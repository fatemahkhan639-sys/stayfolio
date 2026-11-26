import {
  Building2,
  CalendarCheck2,
  CircleDollarSign,
  Moon,
  UsersRound,
} from "lucide-react";
import { Link } from "wouter";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { trpc } from "@/lib/trpc";
import { formatDateRange, formatMoney } from "@shared/stays";

export default function Admin() {
  const me = trpc.auth.me.useQuery();
  const isAdmin = me.data?.role === "admin";
  const summary = trpc.admin.summary.useQuery(undefined, { enabled: isAdmin });

  if (me.isLoading) {
    return (
      <div className="min-h-screen bg-[#f6f3ed] text-[#152321]">
        <SiteHeader />
        <main className="container py-24 text-center text-[#5f6f69]">
          Loading…
        </main>
        <SiteFooter />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#f6f3ed] text-[#152321]">
        <SiteHeader />
        <main className="container py-24 text-center">
          <p className="eyebrow">Operations</p>
          <h1 className="section-title mt-4">
            This page is for administrators.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm text-[#5f6f69]">
            {me.data
              ? "Your account does not have admin access."
              : "Sign in with an admin account to continue."}
          </p>
          <Link
            href={me.data ? "/explore" : "/account"}
            className="mt-8 inline-flex rounded-xl bg-[#1f4b42] px-5 py-3 text-sm font-semibold text-white"
          >
            {me.data ? "Browse stays" : "Sign in"}
          </Link>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const data = summary.data;
  const firstName = me.data?.name?.split(" ")[0] ?? "there";
  const monthly = data?.monthly ?? [];
  const max = Math.max(1, ...monthly.map(item => item.value));

  const metrics = [
    {
      label: "Active stays",
      value: String(data?.stays ?? 0),
      icon: <Building2 className="h-4 w-4" />,
    },
    {
      label: "Reservations",
      value: String(data?.reservations ?? 0),
      icon: <CalendarCheck2 className="h-4 w-4" />,
    },
    {
      label: "Total nights booked",
      value: String(data?.totalNights ?? 0),
      icon: <Moon className="h-4 w-4" />,
    },
    {
      label: "Gross booking value",
      value: formatMoney(data?.grossBookingValue ?? 0),
      icon: <CircleDollarSign className="h-4 w-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f6f3ed] text-[#152321]">
      <SiteHeader />
      <main className="container py-10">
        <div>
          <p className="eyebrow">Operations</p>
          <h1 className="section-title mt-4">Welcome back, {firstName}.</h1>
          <p className="mt-3 text-sm text-[#5f6f69]">
            Figures below are calculated from the reservations made on
            Stayfolio.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map(metric => (
            <div
              key={metric.label}
              className="rounded-2xl border border-[#dfe3dc] bg-[#fffdf9] p-5"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#dcebe2] text-[#1f4b42]">
                {metric.icon}
              </span>
              <p className="mt-6 font-display text-3xl font-semibold tracking-[-.05em]">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-[#83918b]">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
          <section className="rounded-2xl border border-[#dfe3dc] bg-[#fffdf9] p-6">
            <p className="eyebrow">Performance</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-.04em]">
              Booking value by month
            </h2>
            <div className="mt-10 flex h-56 items-end gap-2 border-b border-l border-[#dfe3dc] px-3 pb-0 pt-4">
              {monthly.map((item, index) => (
                <div
                  key={`${item.label}-${index}`}
                  className="group relative flex h-full flex-1 items-end"
                  title={formatMoney(item.value)}
                >
                  <div
                    className="w-full rounded-t-md bg-[#9fc5b5] transition group-hover:bg-[#1f4b42]"
                    style={{ height: `${(item.value / max) * 100}%` }}
                  />
                  <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-[10px] text-[#83918b]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#dfe3dc] bg-[#1f4b42] p-6 text-white">
            <p className="eyebrow text-[#b4d2c3]">At a glance</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-.04em]">
              How guests are booking
            </h2>
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 text-sm">
                <span className="text-white/60">Average stay length</span>
                <span className="font-semibold">
                  {data?.averageStay ?? 0} nights
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/60">Repeat guest rate</span>
                <span className="font-semibold">{data?.repeatRate ?? 0}%</span>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-6 rounded-2xl border border-[#dfe3dc] bg-[#fffdf9] p-6">
          <p className="eyebrow">Latest activity</p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-.04em]">
            Recent reservations
          </h2>
          {data && data.recent.length === 0 ? (
            <p className="mt-6 text-sm text-[#5f6f69]">
              No reservations yet. They will appear here after the first
              booking.
            </p>
          ) : (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-[#dfe3dc] text-xs uppercase tracking-[.12em] text-[#83918b]">
                  <tr>
                    <th className="pb-3 font-semibold">Guest</th>
                    <th className="pb-3 font-semibold">Stay</th>
                    <th className="pb-3 font-semibold">Dates</th>
                    <th className="pb-3 font-semibold">Status</th>
                    <th className="pb-3 text-right font-semibold">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.recent ?? []).map((reservation, index) => (
                    <tr
                      key={`${reservation.guest}-${index}`}
                      className="border-b border-[#eef0ec] last:border-0"
                    >
                      <td className="py-4 font-medium">{reservation.guest}</td>
                      <td className="py-4 text-[#5f6f69]">
                        {reservation.stay}
                      </td>
                      <td className="py-4 text-[#5f6f69]">
                        {formatDateRange(
                          reservation.checkIn,
                          reservation.checkOut
                        )}
                      </td>
                      <td className="py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${
                            reservation.status === "confirmed"
                              ? "bg-[#dcebe2] text-[#1f4b42]"
                              : "bg-[#f2e1d1] text-[#9a634e]"
                          }`}
                        >
                          {reservation.status}
                        </span>
                      </td>
                      <td className="py-4 text-right font-semibold">
                        {formatMoney(reservation.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1f4b42] px-4 py-3 text-sm font-semibold text-white"
          >
            <Building2 className="h-4 w-4" /> Browse catalog
          </Link>
          <Link
            href="/trips"
            className="inline-flex items-center gap-2 rounded-xl border border-[#dfe3dc] bg-[#fffdf9] px-4 py-3 text-sm font-semibold text-[#1f4b42]"
          >
            <UsersRound className="h-4 w-4" /> Guest view
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
