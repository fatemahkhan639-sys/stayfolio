import { useMemo, useState } from "react";
import { ArrowLeft, MapPin, ShieldCheck, Star, Users } from "lucide-react";
import { Link, useLocation, useRoute } from "wouter";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import {
  calculateNights,
  formatMoney,
  getBookingBreakdown,
  getStayBySlug,
} from "@shared/stays";

const dateValue = (offsetDays: number) => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
};

export default function StayDetail() {
  const [, params] = useRoute("/stays/:slug");
  const [, navigate] = useLocation();
  const slug =
    params?.slug ??
    (typeof window !== "undefined"
      ? (window.location.pathname.split("/")[2] ?? "")
      : "");
  const stay = getStayBySlug(slug);
  const { isAuthenticated } = useAuth();
  const [checkIn, setCheckIn] = useState(() => dateValue(7));
  const [checkOut, setCheckOut] = useState(() => dateValue(11));
  const [guests, setGuests] = useState(2);
  const [reservationError, setReservationError] = useState("");

  const breakdown = useMemo(
    () =>
      stay && checkOut > checkIn
        ? getBookingBreakdown(stay, checkIn, checkOut)
        : null,
    [stay, checkIn, checkOut]
  );
  const availability = trpc.reservations.availability.useQuery(
    { stayId: stay?.id ?? 0, checkIn, checkOut },
    { enabled: Boolean(stay && checkOut > checkIn) }
  );
  const startCheckout = trpc.reservations.checkout.useMutation({
    onSuccess: ({ url }) => {
      window.location.href = url;
    },
    onError: error => setReservationError(error.message),
  });

  if (!stay) {
    return (
      <div className="min-h-screen bg-[#fffdf9] text-[#152321]">
        <SiteHeader />
        <main className="container py-24 text-center">
          <p className="eyebrow">Not found</p>
          <h1 className="section-title mt-4">That stay has moved on.</h1>
          <Link
            href="/explore"
            className="mt-7 inline-flex rounded-xl bg-[#1f4b42] px-5 py-3 text-sm font-semibold text-white"
          >
            Browse all stays
          </Link>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const dateError =
    !checkIn || !checkOut
      ? "Choose both dates to continue."
      : checkOut <= checkIn
        ? "Check-out must be after check-in."
        : "";
  const guestError =
    guests > stay.guests
      ? `This stay accommodates up to ${stay.guests} guests.`
      : "";
  const galleryImages = stay.gallery?.length
    ? stay.gallery.slice(0, 4)
    : [stay.imageUrl];
  const unavailable = availability.data === false;
  const facts = [
    { icon: <Star className="h-4 w-4" />, label: `${stay.rating} rating` },
    {
      icon: <Users className="h-4 w-4" />,
      label: `Up to ${stay.guests} guests`,
    },
    { icon: <ShieldCheck className="h-4 w-4" />, label: "Secure payment" },
  ];

  const reserve = () => {
    if (
      !breakdown ||
      dateError ||
      guestError ||
      unavailable ||
      availability.isLoading
    )
      return;
    if (!isAuthenticated) {
      navigate("/account");
      return;
    }
    setReservationError("");
    startCheckout.mutate({
      slug: stay.slug,
      checkIn,
      checkOut,
      guestCount: guests,
    });
  };

  return (
    <div className="min-h-screen bg-[#fffdf9] text-[#152321]">
      <SiteHeader />
      <main className="container py-8 sm:py-12">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-sm text-[#5f6f69] hover:text-[#1f4b42]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all stays
        </Link>
        <div className="mt-7 grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <section>
            <div className="grid aspect-[4/3] w-full grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-3xl bg-[#e6ebe4]">
              {galleryImages.map((image, index) => (
                <img
                  key={`${image}-${index}`}
                  src={image}
                  alt={`${stay.name} view ${index + 1}`}
                  loading={index === 0 ? "eager" : "lazy"}
                  className={`h-full w-full object-cover ${index === 0 ? "row-span-2" : ""}`}
                />
              ))}
            </div>
            <div className="mt-7">
              <p className="eyebrow">{stay.category}</p>
              <h1 className="mt-3 font-display text-5xl font-semibold leading-[.95] tracking-[-.06em] text-[#1f4b42] sm:text-6xl">
                {stay.name}
              </h1>
              <p className="mt-4 flex items-center gap-2 text-sm text-[#5f6f69]">
                <MapPin className="h-4 w-4" />
                {stay.location}
              </p>
            </div>
            <p className="mt-7 max-w-2xl text-base leading-7 text-[#5f6f69]">
              {stay.description}
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {facts.map(fact => (
                <div
                  key={fact.label}
                  className="rounded-2xl bg-[#dcebe2] p-4 text-sm text-[#3e514b]"
                >
                  <span className="flex items-center gap-2 text-[#1f4b42]">
                    {fact.icon}
                    {fact.label}
                  </span>
                </div>
              ))}
            </div>
          </section>
          <aside className="h-fit rounded-3xl border border-[#dfe3dc] bg-white p-6 shadow-[0_18px_50px_rgba(31,75,66,.08)] lg:sticky lg:top-24">
            <div className="flex items-end justify-between">
              <div>
                <span className="font-display text-3xl font-semibold text-[#1f4b42]">
                  {formatMoney(stay.pricePerNight)}
                </span>
                <span className="text-sm text-[#83918b]"> / night</span>
              </div>
              <span className="text-sm text-[#5f6f69]">
                {stay.rating}{" "}
                <Star className="mb-0.5 inline h-3.5 w-3.5 fill-[#e9785c] text-[#e9785c]" />
              </span>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-semibold uppercase tracking-[.1em] text-[#83918b]">
                Check in
                <input
                  type="date"
                  value={checkIn}
                  onChange={event => setCheckIn(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#dfe3dc] bg-[#fffdf9] px-3 py-3 text-sm"
                />
              </label>
              <label className="text-xs font-semibold uppercase tracking-[.1em] text-[#83918b]">
                Check out
                <input
                  type="date"
                  value={checkOut}
                  onChange={event => setCheckOut(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#dfe3dc] bg-[#fffdf9] px-3 py-3 text-sm"
                />
              </label>
            </div>
            <label className="mt-3 block text-xs font-semibold uppercase tracking-[.1em] text-[#83918b]">
              Guests
              <select
                value={guests}
                onChange={event => setGuests(Number(event.target.value))}
                className="mt-2 w-full rounded-xl border border-[#dfe3dc] bg-[#fffdf9] px-3 py-3 text-sm"
              >
                {Array.from(
                  { length: Math.min(stay.guests, 8) },
                  (_, index) => index + 1
                ).map(value => (
                  <option key={value} value={value}>
                    {value} {value === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </label>
            {(dateError || guestError || unavailable || reservationError) && (
              <p className="mt-4 text-sm text-[#b54d3c]">
                {reservationError ||
                  dateError ||
                  guestError ||
                  "These dates are no longer available."}
              </p>
            )}
            <button
              type="button"
              onClick={reserve}
              disabled={
                startCheckout.isPending || availability.isLoading || unavailable
              }
              className="mt-5 w-full rounded-xl bg-[#e9785c] px-5 py-3.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {startCheckout.isPending
                ? "Reserving…"
                : isAuthenticated
                  ? "Reserve stay"
                  : "Sign in to reserve"}
            </button>
            <p className="mt-3 text-center text-xs text-[#83918b]">
              Demo site: payments run in Stripe test mode, so no real money is
              taken.
            </p>
            {breakdown && (
              <div className="mt-6 space-y-3 border-t border-[#dfe3dc] pt-5 text-sm text-[#5f6f69]">
                <div className="flex justify-between">
                  <span>
                    {formatMoney(stay.pricePerNight)} ×{" "}
                    {calculateNights(checkIn, checkOut)} nights
                  </span>
                  <span>{formatMoney(breakdown.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Service and taxes</span>
                  <span>
                    {formatMoney(
                      breakdown.cleaning + breakdown.service + breakdown.taxes
                    )}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#dfe3dc] pt-3 font-semibold text-[#1f4b42]">
                  <span>Total</span>
                  <span>{formatMoney(breakdown.total)}</span>
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
