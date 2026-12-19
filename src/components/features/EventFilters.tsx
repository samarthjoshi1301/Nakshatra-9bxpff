import { Search, X, Code2, Palette, Music2, Trophy, LayoutGrid } from 'lucide-react';
import { CATEGORIES } from '@/constants/events';
import type { Category } from '@/types/event';
const ICONS = { All: LayoutGrid, Tech: Code2, Design: Palette, Cultural: Music2, Sports: Trophy };
interface EventFiltersProps { query: string; setQuery: (value: string) => void; category: Category; setCategory: (value: Category) => void; }
export default function EventFilters({ query, setQuery, category, setCategory }: EventFiltersProps) {
  return <section className="paper mt-7 flex flex-col gap-5 p-5 lg:flex-row lg:items-center lg:justify-between lg:p-6" aria-label="Find campus events">
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">{CATEGORIES.map(item => { const Icon = ICONS[item]; return <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold sm:px-4 ${category === item ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'}`}><Icon size={16} strokeWidth={1.7} />{item}</button>; })}</div>
    <div className="relative w-full lg:w-80"><label htmlFor="event-search" className="sr-only">Search events, clubs, or venues</label><Search size={18} className="absolute left-3.5 top-3.5 text-muted-foreground" /><input id="event-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Find your next thing…" className="h-11 w-full rounded-lg border border-border bg-background pl-11 pr-10 text-sm placeholder:text-muted-foreground" />{query && <button onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center text-muted-foreground"><X size={16} /></button>}</div>
  </section>;
}
