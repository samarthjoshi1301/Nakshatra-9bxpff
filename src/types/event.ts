export type Category = 'All' | 'Tech' | 'Design' | 'Cultural' | 'Sports';
export interface CampusEvent {
  id: string; title: string; category: Exclude<Category, 'All'>; day: string; month: string; date: string;
  time: string; venue: string; club: string; image: string; description: string; attendees: number; tags: string[];
}
