import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import {
  adminProcedure,
  protectedProcedure,
  publicProcedure,
  router,
} from "./_core/trpc";
import {
  createEmailUser,
  createReservation,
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
  filterStays,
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

    create: protectedProcedure
      .input(
        z
          .object({
            stayId: z.number(),
            checkIn: z.string(),
            checkOut: z.string(),
            guestCount: z.number().int().min(1).max(12),
            totalAmount: z.number().positive(),
          })
          .refine(
            ({ checkIn, checkOut }) => isValidDateRange(checkIn, checkOut),
            {
              message: "Check-out must be after check-in.",
            }
          )
      )
      .mutation(({ ctx, input }) =>
        createReservation({
          userId: ctx.user.id,
          stayId: input.stayId,
          checkIn: new Date(input.checkIn),
          checkOut: new Date(input.checkOut),
          guestCount: input.guestCount,
          totalAmount: input.totalAmount,
        })
      ),
  }),

  saved: router({
    toggle: protectedProcedure
      .input(z.object({ stayId: z.number() }))
      .mutation(({ ctx, input }) => toggleSavedStay(ctx.user.id, input.stayId)),
  }),

  admin: router({
    summary: adminProcedure.query(() => ({
      stays: featuredStays.length,
      reservations: 86,
      guestSatisfaction: 4.92,
      grossBookingValue: 48200,
      recent: filterStays().slice(0, 4),
    })),
  }),
});

export type AppRouter = typeof appRouter;
