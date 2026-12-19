import { SearchX } from 'lucide-react';
interface EmptyEventsProps { onReset: () => void; savedOnly: boolean; }
export default function EmptyEvents({ onReset, savedOnly }: EmptyEventsProps) {
  return <div className="paper flex flex-col items-center px-6 py-16 text-center"><SearchX size={36} strokeWidth={1.3} className="mb-4 text-primary" /><h3 className="font-serif text-3xl font-bold">No events found</h3><p className="mb-6 mt-2 max-w-md text-base leading-relaxed text-muted-foreground">{savedOnly ? 'Your next favorite event is waiting. Browse all events and tap the bookmark to save one.' : 'Try a different keyword or category. There’s still something here for you.'}</p><button onClick={onReset} className="secondary-button">Browse all events</button></div>;
}
