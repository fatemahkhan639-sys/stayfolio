import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { ENV } from "./_core/env";
import { getStripe } from "./stripe";
import {
  adminProcedure,
  protectedProcedure,
  publicProcedure,
  router,
} from "./_core/trpc";
import {
  createEmailUser,
  createReservation,
  getAdminSummary,
  getStayBySlugFromDb,
  getUserByEmail,
  isStayAvailable,
  listReservations,
  listStays,
  setEmailPassword,
  toggleSavedStay,
} from "./db";
import { createEmailSession, hashPassword, verifyPassword } from "./auth";
import {
  featuredStays,
  getBookingBreakdown,
  getStayBySlug,
  isValidDateRange,
} from "../shared/stays";

const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;

export const appRouter = router({
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),

    signup: publicProcedure
      .input(
        z.object({
          name: z.string().trim().min(2).max(80),
          email: z.string().trim().email().max(320),
          password: z.string().min(8).max(128),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const email = input.email.toLowerCase();
        const passwordHash = await hashPassword(input.password);
        const existing = await getUserByEmail(email);

        if (existing?.passwordHash) {
          throw new TRPCError({
            code: "CONFLICT",
            message:
              "An account with this email already exists. Try signing in.",
          });
        }

        const user = existing
          ? await setEmailPassword(existing.id, {
              name: input.name,
              passwordHash,
            })
          : await createEmailUser({ email, name: input.name, passwordHash });

        if (!user) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Unable to create your account.",
          });
        }

        ctx.res.cookie(COOKIE_NAME, await createEmailSession(user), {
          ...getSessionCookieOptions(ctx.req),
          maxAge: ONE_YEAR_MS,
        });
        return user;
      }),

    login: publicProcedure
      .input(
        z.object({
          email: z.string().trim().email().max(320),
          password: z.string().min(1).max(128),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const user = await getUserByEmail(input.email.toLowerCase());
        const passwordOk =
          user?.passwordHash &&
          (await verifyPassword(input.password, user.passwordHash));

        if (!user || !passwordOk) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Email or password is incorrect.",
          });
        }

        ctx.res.cookie(COOKIE_NAME, await createEmailSession(user), {
          ...getSessionCookieOptions(ctx.req),
          maxAge: ONE_YEAR_MS,
        });
        return user;
      }),

    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, cookieOptions);
      return { success: true } as const;
    }),
  }),

  stays: router({
    list: publicProcedure
      .input(
        z
          .object({
            destination: z.string().optional(),
            category: z.string().optional(),
            minPrice: z.number().optional(),
            maxPrice: z.number().optional(),
          })
          .optional()
      )
      .query(({ input }) => listStays(input ?? {})),

    featured: publicProcedure.query(() =>
      featuredStays.filter(stay => stay.isFeatured)
    ),

    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) => getStayBySlugFromDb(input.slug)),

    categories: publicProcedure.query(() =>
      Array.from(new Set(featuredStays.map(stay => stay.category)))
    ),
  }),

  reservations: router({
    estimate: publicProcedure
      .input(
        z
          .object({
            slug: z.string(),
            checkIn: z.string(),
            checkOut: z.string(),
          })
          .refine(
            ({ checkIn, checkOut }) => isValidDateRange(checkIn, checkOut),
            {
              message: "Check-out must be after check-in.",
            }
          )
      )
      .query(({ input }) => {
        const stay = getStayBySlug(input.slug);
        return stay
          ? getBookingBreakdown(stay, input.checkIn, input.checkOut)
          : null;
      }),

    availability: publicProcedure
      .input(
        z
          .object({
            stayId: z.number(),
            checkIn: z.string(),
            checkOut: z.string(),
          })
          .refine(
            ({ checkIn, checkOut }) => isValidDateRange(checkIn, checkOut),
            {
              message: "Check-out must be after check-in.",
            }
          )
      )
      .query(({ input }) =>
        isStayAvailable(
          input.stayId,
          new Date(input.checkIn),
          new Date(input.checkOut)
        )
      ),

    mine: protectedProcedure.query(({ ctx }) => listReservations(ctx.user.id)),

    checkout: protectedProcedure
      .input(
        z
          .object({
            slug: z.string(),
            checkIn: z.string(),
            checkOut: z.string(),
            guestCount: z.number().int().min(1).max(12),
          })
          .refine(
            ({ checkIn, checkOut }) => isValidDateRange(checkIn, checkOut),
            {
              message: "Check-out must be after check-in.",
            }
          )
      )
      .mutation(async ({ ctx, input }) => {
        const stay = await getStayBySlugFromDb(input.slug);
        if (!stay) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Stay not found.",
          });
        }
        if (input.guestCount > stay.guests) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: `This stay fits up to ${stay.guests} guests.`,
          });
        }
        const available = await isStayAvailable(
          stay.id,
          new Date(input.checkIn),
          new Date(input.checkOut)
        );
        if (!available) {
          throw new TRPCError({
            code: "CONFLICT",
            message: "These dates are no longer available.",
          });
        }

        const { nights, total } = getBookingBreakdown(
          stay,
          input.checkIn,
          input.checkOut
        );
        const session = await getStripe().checkout.sessions.create({
          mode: "payment",
          customer_email: ctx.user.email ?? undefined,
          line_items: [
            {
              quantity: 1,
              price_data: {
                currency: "usd",
                unit_amount: Math.round(total * 100),
                product_data: {
                  name: stay.name,
                  description: `${nights} night(s), ${input.checkIn} to ${input.checkOut}`,
                },
              },
            },
          ],
          metadata: {
            userId: String(ctx.user.id),
            stayId: String(stay.id),
            checkIn: input.checkIn,
            checkOut: input.checkOut,
            guestCount: String(input.guestCount),
          },
          success_url: `${ENV.appUrl}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${ENV.appUrl}/explore`,
        });

        if (!session.url) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Could not start the payment.",
          });
        }
        return { url: session.url };
      }),

    confirm: protectedProcedure
      .input(z.object({ sessionId: z.string().min(1) }))
      .mutation(async ({ ctx, input }) => {
        const session = await getStripe().checkout.sessions.retrieve(
          input.sessionId
        );
        const meta = session.metadata ?? {};
        if (
          session.payment_status !== "paid" ||
          meta.userId !== String(ctx.user.id)
        ) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "We could not verify this payment.",
          });
        }

        const stayId = Number(meta.stayId);
        const existing = (await listReservations(ctx.user.id)).find(
          item =>
            item.stayId === stayId &&
            new Date(item.checkIn).toISOString().slice(0, 10) ===
              meta.checkIn &&
            new Date(item.checkOut).toISOString().slice(0, 10) ===
              meta.checkOut &&
            item.status !== "cancelled"
        );
        if (existing) return existing;

        return createReservation({
          userId: ctx.user.id,
          stayId,
          checkIn: new Date(meta.checkIn),
          checkOut: new Date(meta.checkOut),
          guestCount: Number(meta.guestCount),
          totalAmount: (session.amount_total ?? 0) / 100,
        });
      }),
  }),

  saved: router({
    toggle: protectedProcedure
      .input(z.object({ stayId: z.number() }))
      .mutation(({ ctx, input }) => toggleSavedStay(ctx.user.id, input.stayId)),
  }),

  admin: router({
    summary: adminProcedure.query(() => getAdminSummary()),
  }),
});

export type AppRouter = typeof appRouter;
