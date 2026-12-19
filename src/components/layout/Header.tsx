import { ArrowUpRight, Sparkles } from 'lucide-react';
interface HeaderProps { savedCount: number; onSaved: () => void; showSaved: boolean; }
export default function Header({ savedCount, onSaved, showSaved }: HeaderProps) {
  return <header className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
    <a href="/" className="flex items-center gap-2 text-primary" aria-label="Nakshatra home"><Sparkles className="h-7 w-7" strokeWidth={1.5} /><span className="font-serif text-3xl font-bold tracking-tight">Nakshatra<span className="text-copper">.</span></span></a>
    <span className="hidden text-xs font-semibold uppercase tracking-[.18em] text-muted-foreground md:block">One campus. Endless possibilities.</span>
    <button onClick={onSaved} aria-pressed={showSaved} className={`secondary-button flex items-center gap-2 ${showSaved ? 'border-primary text-primary' : ''}`}>My events <span className="rounded-full bg-muted px-2 py-0.5 text-xs">{savedCount}</span><ArrowUpRight size={16} /></button>
  </header>;
}
