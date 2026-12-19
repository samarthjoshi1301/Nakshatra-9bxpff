import { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import Header from '@/components/layout/Header';
import FeaturedEvent from '@/components/features/FeaturedEvent';
import EventFilters from '@/components/features/EventFilters';
import EventCard from '@/components/features/EventCard';
import EventDetails from '@/components/features/EventDetails';
import EmptyEvents from '@/components/features/EmptyEvents';
import { EVENTS } from '@/constants/events';
import { useEventActions } from '@/hooks/useEventActions';
import type { CampusEvent, Category } from '@/types/event';
export default function Index() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('All');
  const [selected, setSelected] = useState<CampusEvent | null>(null);
  const [savedOnly, setSavedOnly] = useState(false);
  const { interested, registered, toggleInterest, register } = useEventActions();
  const saved = useMemo(() => new Set([...interested, ...registered]), [interested, registered]);
  const filtered = useMemo(() => EVENTS.filter(event =>
    (category === 'All' || event.category === category) &&
    (!savedOnly || saved.has(event.id)) &&
    `${event.title} ${event.club} ${event.venue} ${event.category} ${event.tags.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [query, category, savedOnly, saved]);
  const reset = () => { setQuery(''); setCategory('All'); setSavedOnly(false); };
  return <>
    <Header savedCount={saved.size} showSaved={savedOnly} onSaved={() => setSavedOnly(value => !value)} />
    <main className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 lg:px-12">
      <FeaturedEvent event={EVENTS[0]} onOpen={() => setSelected(EVENTS[0])} />
      <EventFilters query={query} setQuery={setQuery} category={category} setCategory={setCategory} />
      <section className="mt-9" aria-labelledby="events-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow mb-2 text-primary">Find your kind of happening</p><h2 id="events-heading" className="font-serif text-3xl font-bold sm:text-4xl">{savedOnly ? 'Your campus plans' : 'Make it your kind of week'}<span className="text-primary">.</span></h2></div><p aria-live="polite" className="pb-1 text-sm text-muted-foreground">{filtered.length} {filtered.length === 1 ? 'event' : 'events'} to explore <span className="mx-2">·</span> Dec 21–27, 2026</p></div>
        {filtered.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(event => <EventCard key={event.id} event={event} interested={interested.includes(event.id)} registered={registered.includes(event.id)} onOpen={() => setSelected(event)} onInterest={() => toggleInterest(event.id)} />)}</div> : <EmptyEvents onReset={reset} savedOnly={savedOnly} />}
      </section>
      <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row"><p className="flex items-center gap-2 font-serif text-xl font-semibold text-primary"><Sparkles size={18} strokeWidth={1.5} />Little moments. Lasting memories.</p><p className="text-xs text-muted-foreground">Made for campus life · Sample events, real possibilities.</p></footer>
    </main>
    <EventDetails event={selected} onClose={() => setSelected(null)} interested={!!selected && interested.includes(selected.id)} registered={!!selected && registered.includes(selected.id)} onInterest={() => { if (selected) toggleInterest(selected.id); }} onRegister={() => { if (selected) register(selected.id, selected.title); }} />
  </>;
}
