import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  CalendarDays,
  ChevronDown,
  Menu,
  Search,
  UserRound,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { brandName, navLinks } from "@shared/stays";
import { useAuth } from "@/_core/hooks/useAuth";

export function SiteHeader({ dark = false }: { dark?: boolean }) {
  const [, navigate] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [destination, setDestination] = useState("");
  const [guests, setGuests] = useState(2);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const { user, isAuthenticated, logout } = useAuth();
  const displayName =
    user?.name?.trim() || user?.email?.split("@")[0] || "Guest";
  const initials = displayName.slice(0, 1).toUpperCase();

  const runSearch = () => {
    const params = new URLSearchParams();
    if (destination.trim()) params.set("destination", destination.trim());
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    const query = params.toString() ? `?${params.toString()}` : "";
    navigate(`/explore${query}`);
    setMobileOpen(false);
  };

  const textClass = dark ? "text-white" : "text-[#152321]";
  const mutedClass = dark ? "text-white/70" : "text-[#5f6f69]";

  return (
    <header
      className={`relative z-40 ${dark ? "bg-transparent" : "bg-[#f6f3ed]"}`}
    >
      <div className="container flex h-20 items-center justify-between gap-8">
        <Link href="/" className={`flex items-center gap-2.5 ${textClass}`}>
          <img src="/favicon.svg" alt="" className="h-9 w-9 rounded-[10px]" />
          <span className="font-display text-[23px] font-semibold tracking-[-0.04em]">
            {brandName}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[13px] font-medium transition hover:opacity-70 ${mutedClass}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Popover>
            <PopoverTrigger asChild>
              <button
                className={`flex items-center gap-2 rounded-full px-3 py-2 text-[13px] font-medium transition hover:bg-black/5 ${mutedClass}`}
              >
                <Search className="h-4 w-4" />
                Search
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="end"
              className="w-[360px] rounded-2xl border-[#dfe3dc] bg-[#fffdf9] p-4 shadow-xl"
            >
              <div className="space-y-3">
                <p className="font-display text-lg font-semibold text-[#152321]">
                  Where next?
                </p>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-[#83918b]" />
                  <Input
                    value={destination}
                    onChange={event => setDestination(event.target.value)}
                    onKeyDown={event => event.key === "Enter" && runSearch()}
                    placeholder="City, country, or stay"
                    className="h-10 rounded-xl border-[#dfe3dc] pl-9"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center gap-2 rounded-xl border border-[#dfe3dc] px-3 py-2.5 text-left text-xs text-[#5f6f69]">
                    <CalendarDays className="h-4 w-4 shrink-0" />
                    <span className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-[.08em] text-[#83918b]">
                        Check in
                      </span>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={event => setCheckIn(event.target.value)}
                        className="mt-0.5 w-full bg-transparent text-xs outline-none"
                      />
                    </span>
                  </label>
                  <label className="flex items-center gap-2 rounded-xl border border-[#dfe3dc] px-3 py-2.5 text-left text-xs text-[#5f6f69]">
                    <CalendarDays className="h-4 w-4 shrink-0" />
                    <span className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-[.08em] text-[#83918b]">
                        Check out
                      </span>
                      <input
                        type="date"
                        min={checkIn || undefined}
                        value={checkOut}
                        onChange={event => setCheckOut(event.target.value)}
                        className="mt-0.5 w-full bg-transparent text-xs outline-none"
                      />
                    </span>
                  </label>
                  <button
                    onClick={() =>
                      setGuests(value => (value >= 8 ? 1 : value + 1))
                    }
                    className="flex items-center justify-between rounded-xl border border-[#dfe3dc] px-3 py-2.5 text-left text-xs text-[#5f6f69]"
                  >
                    {guests} guests
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
                <Button
                  onClick={runSearch}
                  className="h-10 w-full rounded-xl bg-[#1f4b42] text-sm text-white hover:bg-[#173b34]"
                >
                  Search stays
                </Button>
              </div>
            </PopoverContent>
          </Popover>
          <Link
            href="/trips"
            className={`rounded-full px-3 py-2 text-[13px] font-medium transition hover:bg-black/5 ${mutedClass}`}
          >
            Trips
          </Link>
          <Link
            href="/host"
            className={`rounded-full px-3 py-2 text-[13px] font-medium transition hover:bg-black/5 ${mutedClass}`}
          >
            List your place
          </Link>
          <Popover>
            <PopoverTrigger asChild>
              <button
                className="grid h-10 w-10 place-items-center rounded-full border border-current/15 transition hover:bg-black/5"
                aria-label="Account"
              >
                {isAuthenticated ? (
                  <span className={`text-sm font-semibold ${textClass}`}>
                    {initials}
                  </span>
                ) : (
                  <UserRound className={`h-4 w-4 ${textClass}`} />
                )}
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="end"
              className="w-64 rounded-2xl border-[#dfe3dc] bg-[#fffdf9] p-4 shadow-xl"
            >
              <div className="space-y-3">
                <div>
                  <p className="text-xs uppercase tracking-[.14em] text-[#83918b]">
                    {isAuthenticated ? "Signed in" : "Your account"}
                  </p>
                  <p className="mt-1 font-semibold text-[#152321]">
                    {isAuthenticated
                      ? `Welcome, ${displayName}`
                      : "Sign in to Stayfolio"}
                  </p>
                </div>
                <Link
                  href={isAuthenticated ? "/trips" : "/account"}
                  className="block rounded-xl bg-[#dcebe2] px-3 py-2.5 text-sm font-semibold text-[#1f4b42]"
                >
                  {isAuthenticated
                    ? "View your trips"
                    : "Sign in or create account"}
                </Link>
                {isAuthenticated && (
                  <button
                    onClick={() => void logout()}
                    className="w-full rounded-xl border border-[#dfe3dc] px-3 py-2.5 text-left text-sm text-[#5f6f69] hover:bg-[#f6f3ed]"
                  >
                    Log out
                  </button>
                )}
              </div>
            </PopoverContent>
          </Popover>
        </div>

        <button
          className={`grid h-10 w-10 place-items-center rounded-full md:hidden ${textClass}`}
          onClick={() => setMobileOpen(value => !value)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="absolute inset-x-0 top-20 border-t border-black/10 bg-[#fffdf9] p-5 shadow-xl md:hidden">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-[#83918b]" />
              <Input
                value={destination}
                onChange={event => setDestination(event.target.value)}
                placeholder="Where do you want to go?"
                className="h-10 rounded-xl pl-9"
              />
            </div>
            <Button
              onClick={runSearch}
              className="h-10 w-full rounded-xl bg-[#1f4b42] text-white"
            >
              Search stays
            </Button>
            <Separator />
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-1 text-sm text-[#152321]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/trips"
              onClick={() => setMobileOpen(false)}
              className="block py-1 text-sm text-[#152321]"
            >
              Trips
            </Link>
            <Link
              href={isAuthenticated ? "/trips" : "/account"}
              onClick={() => setMobileOpen(false)}
              className="block py-1 text-sm text-[#152321]"
            >
              {isAuthenticated ? `Welcome, ${displayName}` : "Account"}
            </Link>
            {isAuthenticated && (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  void logout();
                }}
                className="block py-1 text-left text-sm text-[#152321]"
              >
                Log out
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[#dfe3dc] bg-[#f6f3ed]">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link
            href="/"
            className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#152321]"
          >
            Stayfolio
          </Link>
          <p className="mt-4 max-w-[240px] text-sm leading-6 text-[#5f6f69]">
            Thoughtful places to stay, selected for the way they make you feel.
          </p>
          <p className="mt-8 text-xs text-[#83918b]">
            © {new Date().getFullYear()} Stayfolio
          </p>
        </div>
        <FooterColumn
          title="Explore"
          links={[
            { label: "Stays", href: "/explore" },
            { label: "Collections", href: "/#collections" },
            { label: "Destinations", href: "/#destinations" },
            { label: "Monthly stays", href: "/explore?monthly=true" },
          ]}
        />
        <FooterColumn
          title="Company"
          links={[
            { label: "About Stayfolio", href: "/about" },
            { label: "Journal", href: "/journal" },
            { label: "Careers", href: "/careers" },
            { label: "Press", href: "/press" },
          ]}
        />
        <FooterColumn
          title="Support"
          links={[
            { label: "Help center", href: "/help" },
            { label: "Safety resources", href: "/safety" },
            { label: "Cancellation options", href: "/cancellation" },
            { label: "Contact us", href: "/contact" },
          ]}
        />
      </div>
      <div className="container flex flex-wrap gap-x-6 gap-y-2 border-t border-[#dfe3dc] py-5 text-xs text-[#83918b]">
        <Link href="/privacy" className="transition hover:text-[#e9785c]">
          Privacy
        </Link>
        <Link href="/terms" className="transition hover:text-[#e9785c]">
          Terms
        </Link>
        <Link href="/sitemap" className="transition hover:text-[#e9785c]">
          Sitemap
        </Link>
        <span className="ml-auto">
          Made for the somewhere special in all of us.
        </span>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ label: string; href: string }>;
}) {
  return (
    <div>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#83918b]">
        {title}
      </p>
      <div className="space-y-3">
        {links.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className="block text-sm text-[#3e514b] transition hover:text-[#e9785c]"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default SiteHeader;
