import { useMemo, useState } from "react";
import { CalendarDays, ChevronDown, Filter, MapPin, SlidersHorizontal, Users } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { StayCard } from "@/components/StayCard";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { categories, destinations, featuredStays, filterStays, noResultsMessage, sortOptions } from "@shared/stays";

const today = new Date().toISOString().slice(0, 10);

export default function Explore() {
  const [location] = useLocation();
  const query = useMemo(() => new URLSearchParams(typeof window !== "undefined" ? window.location.search : location.split("?")[1] ?? ""), [location]);
  const [destination, setDestination] = useState(query.get("destination") ?? "");
  const [category, setCategory] = useState(query.get("category") ?? "");
  const [checkIn, setCheckIn] = useState(query.get("checkIn") ?? "");
  const [checkOut, setCheckOut] = useState(query.get("checkOut") ?? "");
  const [guests, setGuests] = useState("2");
  const [sort, setSort] = useState("Recommended");
  const [maxPrice, setMaxPrice] = useState("750");
  const [mobileFilters, setMobileFilters] = useState(false);

  const results = useMemo(() => {
    const stays = filterStays(destination, category, undefined, Number(maxPrice)).filter((stay) => stay.guests >= Number(guests));
    return [...stays].sort((a, b) => sort === "Price: low to high" ? a.pricePerNight - b.pricePerNight : sort === "Highest rated" ? b.rating - a.rating : Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating);
  }, [destination, category, guests, maxPrice, sort]);

  const hasDates = Boolean(checkIn || checkOut);
  const datesComplete = Boolean(checkIn && checkOut);
  const invalidDates = Boolean(checkIn && checkOut && checkOut <= checkIn);
  const reset = () => {
    setDestination("");
    setCategory("");
    setCheckIn("");
    setCheckOut("");
    setGuests("2");
    setMaxPrice("750");
    setSort("Recommended");
  };

  const filters = <div className="space-y-5">
    <div>
      <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#83918b]">Search</label>
      <div className="relative"><MapPin className="absolute left-3 top-3 h-4 w-4 text-[#83918b]" /><Input value={destination} onChange={(event) => setDestination(event.target.value)} placeholder="City or country" className="h-10 rounded-xl pl-9" /></div>
    </div>
    <div className="grid grid-cols-2 gap-3">
      <label className="block"><span className="mb-2 flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#83918b]"><CalendarDays className="h-3.5 w-3.5" /> Check in</span><Input type="date" min={today} value={checkIn} onChange={(event) => setCheckIn(event.target.value)} className="h-10 rounded-xl text-xs" /></label>
      <label className="block"><span className="mb-2 flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#83918b]"><CalendarDays className="h-3.5 w-3.5" /> Check out</span><Input type="date" min={checkIn || today} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} className="h-10 rounded-xl text-xs" /></label>
    </div>
    <div>
      <label className="mb-2 flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#83918b]"><Users className="h-3.5 w-3.5" /> Guests</label>
      <Select value={guests} onValueChange={setGuests}><SelectTrigger className="h-10 rounded-xl"><SelectValue /></SelectTrigger><SelectContent>{Array.from({ length: 8 }, (_, index) => index + 1).map((count) => <SelectItem key={count} value={String(count)}>{count} {count === 1 ? "guest" : "guests"}</SelectItem>)}</SelectContent></Select>
    </div>
    <div>
      <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#83918b]">Collection</label>
      <Select value={category || "all"} onValueChange={(value) => setCategory(value === "all" ? "" : value)}><SelectTrigger className="h-10 rounded-xl"><SelectValue placeholder="All collections" /></SelectTrigger><SelectContent><SelectItem value="all">All collections</SelectItem>{categories.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select>
    </div>
    <div>
      <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#83918b]">Nightly budget</label>
      <Select value={maxPrice} onValueChange={setMaxPrice}><SelectTrigger className="h-10 rounded-xl"><SelectValue /></SelectTrigger><SelectContent>{[200, 300, 500, 750].map((price) => <SelectItem key={price} value={String(price)}>Up to ${price} / night</SelectItem>)}</SelectContent></Select>
    </div>
    <Button variant="outline" onClick={reset} className="h-10 w-full rounded-xl border-[#dfe3dc] text-[#5f6f69]">Reset filters</Button>
  </div>;

  return <div className="min-h-screen bg-[#fffdf9] text-[#152321]"><SiteHeader /><main className="container mx-auto px-5 py-12 sm:px-8 lg:px-10"><div className="flex flex-col gap-4 border-b border-[#dfe3dc] pb-9 md:flex-row md:items-end md:justify-between"><div><p className="eyebrow">The collection</p><h1 className="section-title mt-4">Find a stay with a little more soul.</h1><p className="mt-4 max-w-xl text-sm leading-6 text-[#5f6f69]">From sea-facing hideaways to city apartments with soul, discover spaces selected for how they make you feel.</p></div><Sheet open={mobileFilters} onOpenChange={setMobileFilters}><SheetTrigger asChild><Button variant="outline" className="h-10 rounded-xl border-[#dfe3dc] md:hidden"><SlidersHorizontal className="mr-2 h-4 w-4" /> Filters</Button></SheetTrigger><SheetContent className="w-[min(88vw,420px)] overflow-y-auto bg-[#fffdf9] px-7 sm:px-9"><SheetHeader><SheetTitle>Refine your search</SheetTitle></SheetHeader><div className="mt-8">{filters}</div></SheetContent></Sheet></div><div className="mt-9 grid gap-10 lg:grid-cols-[220px_1fr]"><aside className="hidden lg:block">{filters}</aside><div className="min-w-0 lg:pl-2"><div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-[#5f6f69]"><span className="font-semibold text-[#152321]">{results.length}</span> {results.length === 1 ? "place" : "places"} to stay</p>{hasDates && <p className={`mt-1 text-xs ${invalidDates ? "text-red-600" : "text-[#83918b]"}`}>{invalidDates ? "Check-out must be after check-in." : datesComplete ? `Searching ${guests} ${Number(guests) === 1 ? "guest" : "guests"} for your selected dates.` : "Choose both dates to complete your search."}</p>}</div><Select value={sort} onValueChange={setSort}><SelectTrigger className="h-9 w-[180px] rounded-xl border-[#dfe3dc] text-xs"><SelectValue /><ChevronDown className="h-3.5 w-3.5" /></SelectTrigger><SelectContent>{sortOptions.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select></div>{results.length ? <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">{results.map((stay) => <StayCard key={stay.id} stay={stay} />)}</div> : <div className="rounded-2xl border border-dashed border-[#cfd7d1] bg-[#f6f3ed] p-10 text-center"><Filter className="mx-auto h-7 w-7 text-[#83918b]" /><h2 className="mt-4 font-display text-2xl font-semibold">No stays match those filters</h2><p className="mt-2 text-sm text-[#5f6f69]">{noResultsMessage}</p><Button onClick={reset} className="mt-6 rounded-xl bg-[#1f4b42] text-white">Clear filters</Button></div>}<div className="mt-16 border-t border-[#dfe3dc] pt-10"><p className="eyebrow">Not sure where to start?</p><div className="mt-6 grid gap-4 sm:grid-cols-4">{destinations.map((item) => <Link key={item.name} href={`/explore?destination=${item.name}`} className="group relative overflow-hidden rounded-xl"><img src={item.image} alt={item.name} loading="lazy" sizes="(min-width: 640px) 25vw, 92vw" className="aspect-[1.3] w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" /><span className="absolute bottom-3 left-3 text-sm font-medium text-white">{item.name}</span></Link>)}</div></div></div></div></main><SiteFooter /></div>;
}
