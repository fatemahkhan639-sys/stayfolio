import { useState } from "react";
import { Heart, MapPin, Star } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { formatMoney, type Stay } from "@shared/stays";

export function StayCard({ stay, compact = false }: { stay: Stay; compact?: boolean }) {
  const [saved, setSaved] = useState(false);

  return (
    <article className={`group ${compact ? "" : "min-w-0"}`}>
      <div className="relative overflow-hidden rounded-2xl bg-[#e6ebe4]">
        <Link href={`/stays/${stay.slug}`} className="block">
          <img src={stay.imageUrl} alt={stay.name} loading="lazy" sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 92vw" className={`w-full object-cover transition duration-500 ease-out group-hover:scale-[1.035] ${compact ? "aspect-[1.15]" : "aspect-[1.08]"}`} />
        </Link>
        <Button type="button" variant="ghost" size="icon" onClick={() => setSaved((value) => !value)} className="absolute right-3 top-3 h-9 w-9 rounded-full bg-white/85 text-[#152321] shadow-sm backdrop-blur transition hover:bg-white hover:text-[#e9785c]" aria-label={saved ? `Remove ${stay.name} from saved stays` : `Save ${stay.name}`} aria-pressed={saved}><Heart className={`h-4 w-4 transition ${saved ? "fill-[#e9785c] text-[#e9785c]" : ""}`} /></Button>
        {stay.isFeatured && <span className="absolute bottom-3 left-3 rounded-full bg-[#fffdf9]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1f4b42]">Featured</span>}
      </div>
      <Link href={`/stays/${stay.slug}`} className="mt-4 block">
        <div className="flex items-start justify-between gap-3"><div><p className="flex items-center gap-1 text-xs text-[#83918b]"><MapPin className="h-3.5 w-3.5" />{stay.location}</p><h3 className="mt-1 font-display text-[19px] font-semibold tracking-[-0.025em] text-[#152321]">{stay.name}</h3></div><p className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[#152321]"><Star className="h-3.5 w-3.5 fill-[#e9785c] text-[#e9785c]" />{stay.rating.toFixed(2)}</p></div>
        <p className="mt-2 line-clamp-2 text-sm leading-5 text-[#5f6f69]">{stay.description}</p>
        <p className="mt-3 text-sm text-[#3e514b]"><span className="font-semibold text-[#152321]">{formatMoney(stay.pricePerNight)}</span> night <span className="mx-1 text-[#c6ccc7]">·</span> {stay.reviewCount} reviews</p>
      </Link>
    </article>
  );
}

export function StayCardSkeleton() {
  return <div className="animate-pulse"><div className="aspect-[1.08] rounded-2xl bg-[#e5e9e3]" /><div className="mt-4 h-3 w-24 rounded bg-[#e5e9e3]" /><div className="mt-2 h-5 w-36 rounded bg-[#e5e9e3]" /><div className="mt-2 h-4 w-full rounded bg-[#e5e9e3]" /></div>;
}

export default StayCard;
