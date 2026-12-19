import { CalendarDays, Clock3, MapPin, Users, Bookmark, Check, ArrowUpRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import type { CampusEvent } from '@/types/event';
interface EventDetailsProps { event: CampusEvent | null; onClose: () => void; interested: boolean; registered: boolean; onInterest: () => void; onRegister: () => void; }
export default function EventDetails({ event, onClose, interested, registered, onInterest, onRegister }: EventDetailsProps) {
  return <Dialog open={Boolean(event)} onOpenChange={open => { if (!open) onClose(); }}><DialogContent className="max-h-[90dvh] max-w-xl overflow-y-auto rounded-2xl border-border bg-card p-0">{event && <>
    <img src={event.image} alt={event.title} className="h-44 w-full object-cover sm:h-52" />
    <div className="p-6"><DialogHeader className="text-left"><p className="eyebrow text-primary">{event.category} · {event.club}</p><DialogTitle className="font-serif text-4xl font-bold">{event.title}</DialogTitle><DialogDescription className="pt-2 text-base leading-relaxed text-muted-foreground">{event.description}</DialogDescription></DialogHeader>
      <div className="my-6 grid gap-4 rounded-xl bg-background p-4 text-sm"><p className="flex items-center gap-3"><CalendarDays size={18} className="text-primary" />{event.date}</p><p className="flex items-center gap-3"><Clock3 size={18} className="text-primary" />{event.time}</p><p className="flex items-center gap-3"><MapPin size={18} className="text-primary" />{event.venue}</p><p className="flex items-center gap-3"><Users size={18} className="text-primary" /><span><strong>{event.attendees + (registered ? 1 : 0)}</strong> students registered{interested ? ' · You’re interested' : ''}</span></p></div>
      <div className="mb-6 flex flex-wrap gap-2">{event.tags.map(tag => <span key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{tag}</span>)}</div>
      {registered && <p role="status" className="mb-4 rounded-lg bg-muted p-3 text-sm font-medium text-success">You’re on the list! We look forward to seeing you there.</p>}
      <div className="flex gap-3"><button onClick={onInterest} aria-pressed={interested} className="secondary-button flex flex-1 items-center justify-center gap-2"><Bookmark size={17} fill={interested ? 'currentColor' : 'none'} />{interested ? 'Interested' : 'I’m interested'}</button><button onClick={onRegister} disabled={registered} className="primary-button flex flex-1 items-center justify-center gap-2">{registered ? <Check size={17} /> : <ArrowUpRight size={17} />}{registered ? 'Registered' : 'Register — free'}</button></div>
      <p className="mt-3 text-center text-xs text-muted-foreground">Sample event · Registration is saved only on this device.</p>
    </div></>}</DialogContent></Dialog>;
}
