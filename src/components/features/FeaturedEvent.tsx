import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import hero from '@/assets/festival-hero.jpg';
import type { CampusEvent } from '@/types/event';
interface FeaturedEventProps { event: CampusEvent; onOpen: () => void; }
export default function FeaturedEvent({ event, onOpen }: FeaturedEventProps) {
  return <section className="relative isolate overflow-hidden rounded-[24px] bg-copper text-primary-foreground sm:rounded-[32px]" aria-label="Featured event">
    <img src={hero} alt="Warm stage lights over a celebrating campus festival crowd" className="absolute inset-0 -z-20 h-full w-full object-cover" />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-foreground/90 via-foreground/60 to-foreground/10" />
    <div className="relative px-6 py-10 sm:px-10 sm:py-12 lg:px-12">
      <div className="mb-6 flex items-center gap-3"><span className="rounded-full border border-cream/50 bg-cream/10 px-3 py-2 text-[11px] font-bold uppercase tracking-[.16em]">Featured event</span><span className="text-xs text-cream">The campus comes alive</span></div>
      <p className="eyebrow mb-2 text-cream">Let your inner world show out</p>
      <h1 className="max-w-xl font-serif text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">Your fest.<br />Your way.</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-cream sm:text-base">Find your people. Follow your curiosity.<br />Discover what’s happening at your campus.</p>
      <div className="mt-7 flex flex-wrap items-center gap-4 sm:gap-6"><button onClick={onOpen} className="primary-button flex items-center gap-3">Explore {event.title} <ArrowUpRight size={18} /></button><div className="flex flex-wrap gap-4 text-xs text-cream"><span className="flex items-center gap-1.5"><CalendarDays size={15} />Dec 21 · 6 PM</span><span className="flex items-center gap-1.5"><MapPin size={15} />Amphitheatre</span></div></div>
    </div>
    <div className="absolute bottom-10 right-10 hidden border-l border-cream/50 pl-5 lg:block"><p className="font-serif text-4xl">01 / 06</p><p className="mt-1 text-xs uppercase tracking-widest text-cream">Moments worth showing up for</p></div>
  </section>;
}
