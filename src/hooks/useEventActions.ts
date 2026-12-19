import { useState } from 'react';
import { toast } from 'sonner';
const read = (key: string) => (localStorage.getItem(key) || '').split(',').filter(Boolean);
export function useEventActions() {
  const [interested, setInterested] = useState<string[]>(() => read('nakshatra-interested'));
  const [registered, setRegistered] = useState<string[]>(() => read('nakshatra-registered'));
  const toggleInterest = (id: string) => {
    const next = interested.includes(id) ? interested.filter(value => value !== id) : [...interested, id];
    setInterested(next); localStorage.setItem('nakshatra-interested', next.join(','));
    toast.success(next.includes(id) ? 'Saved to your interests. Make it your kind of week.' : 'Removed from your interests.');
  };
  const register = (id: string, title: string) => {
    if (registered.includes(id)) return;
    const next = [...registered, id]; setRegistered(next); localStorage.setItem('nakshatra-registered', next.join(','));
    toast.success(`You're on the list for ${title}!`, { description: 'Demo registration saved on this device. See you there!' });
  };
  return { interested, registered, toggleInterest, register };
}
