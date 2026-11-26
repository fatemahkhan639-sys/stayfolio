import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Compass,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { StayCard } from "@/components/StayCard";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import {
  destinations,
  featuredStays,
  heroImage,
  hostPerks,
  homeStats,
  averageRating,
  quote,
  quoteAttribution,
} from "@shared/stays";
import { useState } from "react";

const highlights = [
  {
    title: "Know the price upfront",
    copy: "See the nightly rate, the fees and the total before you pay.",
  },
  {
    title: "Chosen with care",
    copy: "Every space is picked for character, comfort and a sense of place.",
  },
  {
    title: "Secure checkout",
    copy: "Payments go through Stripe. On this demo site they run in test mode.",
  },
];

export default function Home() {
  const [destination, setDestination] = useState("");

  return (
    <div className="min-h-screen bg-[#fffdf9] text-[#152321]">
      <section className="relative min-h-[800px] overflow-hidden bg-[#1f4b42] text-white md:min-h-[690px]">
        <div className="absolute inset-0 opacity-35">
          <img
            src={heroImage}
            alt="Jungle villa with pool"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,38,33,.9),rgba(20,60,51,.45),rgba(12,38,33,.3))]" />
        <SiteHeader dark />
        <div className="container relative flex min-h-[720px] items-center pb-24 pt-12 md:min-h-[610px] md:pb-20">
          <div className="max-w-3xl">
            <p className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#dcebe2]">
              <Sparkles className="h-4 w-4 text-[#e9785c]" />
              Stay a little closer to what matters
            </p>
            <h1 className="max-w-3xl font-display text-6xl font-medium leading-[.96] tracking-[-0.06em] sm:text-7xl lg:text-[96px]">
              Find your
              <br />
              <span className="text-[#f1cbb3]">somewhere</span> special.
            </h1>
            <p className="mt-8 max-w-md text-base leading-7 text-white/75">
              Characterful places, thoughtful hosts, and the kind of details you
              remember long after checkout.
            </p>
          </div>
          <div className="absolute bottom-7 left-4 right-4 lg:left-auto lg:right-8 lg:w-[760px]">
            <div className="flex flex-col gap-2 rounded-2xl bg-[#fffdf9] p-2 text-[#152321] shadow-2xl sm:flex-row sm:items-center">
              <div className="flex flex-1 items-center gap-3 rounded-xl px-4 py-3">
                <Compass className="h-5 w-5 text-[#e9785c]" />
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="home-destination"
                    className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#83918b]"
                  >
                    Where
                  </label>
                  <Input
                    id="home-destination"
                    value={destination}
                    onChange={event => setDestination(event.target.value)}
                    placeholder="Search a city or country"
                    className="h-6 border-0 bg-transparent p-0 text-sm shadow-none focus-visible:ring-0"
                  />
                </div>
              </div>
              <div className="hidden h-9 w-px bg-[#dfe3dc] sm:block" />
              <Link
                href={`/explore${destination ? `?destination=${encodeURIComponent(destination)}` : ""}`}
                className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#e9785c] px-6 text-sm font-semibold text-white transition hover:bg-[#d9664f]"
              >
                Search stays <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#dfe3dc] bg-[#fffdf9]">
        <div className="container grid grid-cols-1 gap-7 py-7 sm:grid-cols-3">
          {homeStats.map(stat => (
            <div
              key={stat.label}
              className="flex items-center gap-3 sm:justify-center sm:border-r sm:border-[#dfe3dc] last:border-0"
            >
              <p className="font-display text-3xl font-semibold tracking-[-0.04em] text-[#1f4b42]">
                {stat.value}
              </p>
              <p className="max-w-[100px] text-xs leading-4 text-[#83918b]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="collections" className="container scroll-mt-8 py-24">
        <div className="mb-11 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">The Stayfolio edit</p>
            <h2 className="section-title mt-4 max-w-xl">
              Spaces worth making plans for.
            </h2>
          </div>
          <Link
            href="/explore"
            className="group flex items-center gap-2 text-sm font-semibold text-[#1f4b42]"
          >
            Browse all stays{" "}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featuredStays.slice(0, 4).map(stay => (
            <StayCard key={stay.id} stay={stay} />
          ))}
        </div>
      </section>

      <section className="bg-[#dcebe2] py-24">
        <div className="container grid items-center gap-14 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="eyebrow text-[#5b786e]">Why Stayfolio</p>
            <h2 className="section-title mt-4 max-w-lg">
              A better way to stay somewhere new.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-7 text-[#5f6f69]">
              A great stay is more than a room. It is a window left open, a host
              who knows the best bakery, and enough space to feel like yourself.
            </p>
            <div className="mt-9 space-y-5">
              {highlights.map((item, index) => (
                <div key={item.title} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#1f4b42] text-white">
                    {index === 0 ? (
                      <ShieldCheck className="h-4 w-4" />
                    ) : index === 1 ? (
                      <Leaf className="h-4 w-4" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#152321]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#5f6f69]">
                      {item.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[28px] rounded-bl-[96px]">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1300&q=84"
                alt="Quiet interior"
                className="aspect-[1.08] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-7 -left-7 hidden w-52 rounded-2xl bg-[#fffdf9] p-5 shadow-xl sm:block">
              <p className="font-display text-3xl font-semibold tracking-[-0.05em] text-[#1f4b42]">
                {averageRating.toFixed(2)}
              </p>
              <p className="mt-1 text-xs leading-5 text-[#83918b]">
                average rating across the collection
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="destinations" className="container scroll-mt-8 py-24">
        <div className="mb-11 flex items-end justify-between">
          <div>
            <p className="eyebrow">Go somewhere</p>
            <h2 className="section-title mt-4">Start with a feeling.</h2>
          </div>
          <Link
            href="/explore"
            className="hidden items-center gap-2 text-sm font-semibold text-[#1f4b42] sm:flex"
          >
            Explore destinations <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map(place => (
            <Link
              key={place.name}
              href={`/explore?destination=${place.name}`}
              className="group relative aspect-[1.3] overflow-hidden rounded-2xl"
            >
              <img
                src={place.image}
                alt={place.name}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-5 left-5 text-white">
                <p className="font-display text-2xl font-semibold tracking-[-0.04em]">
                  {place.name}
                </p>
                <p className="mt-1 text-xs text-white/70">{place.country}</p>
              </div>
              <ArrowUpRight className="absolute right-4 top-4 h-5 w-5 text-white opacity-0 transition group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#f2e1d1] py-20">
        <div className="container grid gap-12 lg:grid-cols-[1fr_.8fr] lg:items-end">
          <div>
            <p className="eyebrow text-[#9a634e]">A note from the road</p>
            <blockquote className="mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#55372d] sm:text-5xl">
              “{quote}”
            </blockquote>
            <p className="mt-7 text-sm text-[#9a634e]">{quoteAttribution}</p>
          </div>
          <div className="lg:justify-self-end">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border-b border-[#bd8b75] pb-3 text-sm font-semibold text-[#55372d] hover:text-[#e9785c]"
            >
              Write to me <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-3 max-w-md text-xs leading-5 text-[#9a634e]">
              Questions about a stay or about this project? Send a message and I
              will reply.
            </p>
          </div>
        </div>
      </section>

      <section className="container py-24">
        <div className="relative overflow-hidden rounded-[28px] bg-[#1f4b42] px-7 py-14 text-white sm:px-14">
          <div className="absolute right-0 top-0 h-full w-1/2 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1000&q=80"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <div className="relative max-w-xl">
            <p className="eyebrow text-[#b4d2c3]">For hosts with heart</p>
            <h2 className="mt-5 font-display text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              Have a space with a story?
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-7 text-white/70">
              Share your space with travellers who notice the details. Send me a
              few words about your place and I will reply by email.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              {hostPerks.map(perk => (
                <span
                  key={perk}
                  className="flex items-center gap-2 text-xs text-white/80"
                >
                  <Check className="h-4 w-4 text-[#f1cbb3]" />
                  {perk}
                </span>
              ))}
            </div>
            <Link
              href="/host"
              className="mt-9 inline-flex h-11 items-center gap-2 rounded-xl bg-[#e9785c] px-5 text-sm font-semibold text-white transition hover:bg-[#d9664f]"
            >
              Learn about hosting <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
