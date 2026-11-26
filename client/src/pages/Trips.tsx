import { CalendarDays, ChevronRight, MapPin, UserRound } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { featuredStays, formatDateRange, formatMoney } from "@shared/stays";
import { useAuth } from "@/_core/hooks/useAuth";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";

export default function Trips() {
  const { isAuthenticated, loading } = useAuth();
  const reservationsQuery = trpc.reservations.mine.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const reservations = reservationsQuery.data ?? [];

  return (
    <div className="min-h-screen bg-[#fffdf9] text-[#152321]">
      <SiteHeader />
      <main className="container py-12">
        <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block">
            <p className="eyebrow">Your account</p>
            <nav className="mt-6 space-y-1">
              {["Trips", "Account"].map((item, index) => (
                <Link
                  key={item}
                  href={index === 0 ? "/trips" : "/account"}
                  className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm ${
                    index === 0
                      ? "bg-[#dcebe2] font-semibold text-[#1f4b42]"
                      : "text-[#5f6f69] hover:bg-[#f6f3ed]"
                  }`}
                >
                  {item}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              ))}
            </nav>
          </aside>

          <section>
            <p className="eyebrow">Your travel notebook</p>
            <h1 className="section-title mt-4">Trips</h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-[#5f6f69]">
              The places you have booked, all in one place.
            </p>

            {loading ? (
              <div className="mt-10 rounded-2xl bg-[#f6f3ed] p-8 text-sm text-[#5f6f69]">
                Loading trips…
              </div>
            ) : !isAuthenticated ? (
              <div className="mt-10 rounded-2xl border border-[#dfe3dc] bg-[#f6f3ed] p-8">
                <h2 className="font-display text-2xl font-semibold tracking-[-.04em]">
                  Sign in to see your trips
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#5f6f69]">
                  Your reservations are saved to your account.
                </p>
                <Link
                  href="/account"
                  className="mt-5 inline-flex rounded-xl bg-[#1f4b42] px-5 py-3 text-sm font-semibold text-white"
                >
                  Sign in
                </Link>
              </div>
            ) : (
              <>
                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#dfe3dc] pb-4">
                  <h2 className="font-display text-2xl font-semibold tracking-[-.04em]">
                    Your upcoming trips
                  </h2>
                  <span className="rounded-full bg-[#f6f3ed] px-3 py-1 text-xs text-[#5f6f69]">
                    {reservations.length}{" "}
                    {reservations.length === 1 ? "trip" : "trips"}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {reservations.map(reservation => {
                    const stay = reservation.stay;
                    const propertyName = stay?.name ?? "Stay";
                    const propertySlug = stay?.slug ?? "explore";
                    const imageUrl = stay?.imageUrl ?? "/favicon.svg";
                    const catalogStay = featuredStays.find(
                      item => item.slug === propertySlug
                    );
                    const stayGallery = stay?.gallery?.filter(
                      (image): image is string => Boolean(image)
                    );
                    const gallery =
                      stayGallery && stayGallery.length > 1
                        ? stayGallery
                        : (catalogStay?.gallery ?? [imageUrl]);
                    const tripImages = gallery.slice(0, 3);

                    return (
                      <article
                        key={reservation.id}
                        className="flex flex-col gap-5 rounded-2xl border border-[#dfe3dc] bg-[#fffdf9] p-4 sm:flex-row"
                      >
                        <div className="grid aspect-[1.35] w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden rounded-xl sm:h-40 sm:w-52 sm:shrink-0">
                          {tripImages.map((image, index) => (
                            <img
                              key={`${image}-${index}`}
                              src={image}
                              alt={`${propertyName} view ${index + 1}`}
                              loading="lazy"
                              className={`h-full w-full object-cover ${
                                index === 0 ? "row-span-2" : ""
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div>
                                <p className="flex items-center gap-1 text-xs text-[#83918b]">
                                  <MapPin className="h-3.5 w-3.5" />
                                  Your reservation
                                </p>
                                <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-.04em]">
                                  {propertyName}
                                </h3>
                              </div>
                              <span className="rounded-full bg-[#dcebe2] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.1em] text-[#1f4b42]">
                                {reservation.status}
                              </span>
                            </div>
                            <p className="mt-3 flex items-center gap-2 text-sm text-[#5f6f69]">
                              <CalendarDays className="h-4 w-4" />
                              {formatDateRange(
                                new Date(reservation.checkIn)
                                  .toISOString()
                                  .slice(0, 10),
                                new Date(reservation.checkOut)
                                  .toISOString()
                                  .slice(0, 10)
                              )}{" "}
                              · {reservation.guestCount} guests
                            </p>
                          </div>
                          <div className="mt-5 flex flex-wrap items-center gap-4">
                            <Link
                              href={`/stays/${propertySlug}`}
                              className="text-sm font-semibold text-[#1f4b42]"
                            >
                              View stay
                            </Link>
                            <span className="text-sm text-[#83918b]">
                              Total {formatMoney(reservation.totalAmount)}
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {!reservations.length && (
                  <div className="mt-5 rounded-2xl border border-dashed border-[#cfd7d1] bg-[#f6f3ed] p-8 text-sm text-[#5f6f69]">
                    You have no reservations yet. Explore a stay when you find
                    one that feels right.
                  </div>
                )}
              </>
            )}

            <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl bg-[#dcebe2] p-7 sm:flex-row sm:items-center sm:p-9">
              <h2 className="max-w-lg font-display text-3xl font-semibold tracking-[-.04em] text-[#1f4b42]">
                Looking for the next somewhere special?
              </h2>
              <Link
                href="/explore"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1f4b42] px-5 py-3 text-sm font-semibold text-white"
              >
                Browse stays <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function Account() {
  const { user, isAuthenticated, logout } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const utils = trpc.useUtils();
  const login = trpc.auth.login.useMutation({
    onSuccess: async () => {
      await utils.auth.me.invalidate();
    },
  });
  const signup = trpc.auth.signup.useMutation({
    onSuccess: async () => {
      await utils.auth.me.invalidate();
    },
  });
  const pending = login.isPending || signup.isPending;
  const displayName =
    user?.name?.trim() || user?.email?.split("@")[0] || "there";

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    try {
      if (mode === "signup")
        await signup.mutateAsync({ name, email, password });
      else await login.mutateAsync({ email, password });
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Unable to complete authentication."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#fffdf9] text-[#152321]">
      <SiteHeader />
      <main className="container flex min-h-[600px] items-center justify-center py-20">
        <div className="w-full max-w-md rounded-3xl border border-[#dfe3dc] bg-[#fffdf9] p-8 text-center shadow-[0_16px_40px_rgba(21,35,33,.07)]">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#dcebe2] text-[#1f4b42]">
            <UserRound className="h-6 w-6" />
          </div>
          {isAuthenticated ? (
            <>
              <h1 className="mt-6 font-display text-3xl font-semibold tracking-[-.04em]">
                Welcome, {displayName}
              </h1>
              <p className="mt-3 text-sm leading-6 text-[#5f6f69]">
                Your Stayfolio account is ready. View your trips and manage your
                bookings here.
              </p>
              <Link
                href="/trips"
                className="mt-7 inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#1f4b42] text-sm font-semibold text-white hover:bg-[#173b34]"
              >
                View your trips
              </Link>
              <button
                onClick={() => void logout()}
                className="mt-4 text-sm font-semibold text-[#e9785c] hover:underline"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <h1 className="mt-6 font-display text-3xl font-semibold tracking-[-.04em]">
                {mode === "login" ? "Welcome back" : "Create your account"}
              </h1>
              <p className="mt-3 text-sm leading-6 text-[#5f6f69]">
                {mode === "login"
                  ? "Sign in to manage your reservations and keep your travel plans in one place."
                  : "Create an account to book stays and manage your reservations."}
              </p>
              <form onSubmit={submit} className="mt-7 space-y-3 text-left">
                {mode === "signup" && (
                  <Input
                    required
                    minLength={2}
                    maxLength={80}
                    value={name}
                    onChange={event => setName(event.target.value)}
                    placeholder="Full name"
                    className="h-11 rounded-xl border-[#dfe3dc]"
                  />
                )}
                <Input
                  required
                  type="email"
                  value={email}
                  onChange={event => setEmail(event.target.value)}
                  placeholder="Email address"
                  className="h-11 rounded-xl border-[#dfe3dc]"
                />
                <Input
                  required
                  minLength={8}
                  type="password"
                  value={password}
                  onChange={event => setPassword(event.target.value)}
                  placeholder="Password (8+ characters)"
                  className="h-11 rounded-xl border-[#dfe3dc]"
                />
                {formError && (
                  <p className="text-sm text-[#b84d3b]">{formError}</p>
                )}
                <Button
                  disabled={pending}
                  type="submit"
                  className="h-11 w-full rounded-xl bg-[#1f4b42] text-white hover:bg-[#173b34]"
                >
                  {pending
                    ? "Please wait…"
                    : mode === "login"
                      ? "Sign in"
                      : "Create account"}
                </Button>
              </form>
              <button
                onClick={() => {
                  setMode(mode === "login" ? "signup" : "login");
                  setFormError("");
                }}
                className="mt-4 text-sm font-semibold text-[#e9785c] hover:underline"
              >
                {mode === "login"
                  ? "New here? Create an account"
                  : "Already have an account? Sign in"}
              </button>
              <p className="mt-6 text-xs leading-5 text-[#83918b]">
                Your password is securely protected and never shown in the
                browser URL.
              </p>
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
