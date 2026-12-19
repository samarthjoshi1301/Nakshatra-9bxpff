import { Link } from 'react-router-dom';
export default function NotFound() {
  return <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center"><p className="eyebrow text-primary">A little off campus</p><h1 className="my-4 font-serif text-6xl font-bold">Page not found</h1><p className="mb-6 text-muted-foreground">Let’s get you back to what’s happening.</p><Link to="/" className="primary-button">Discover events</Link></main>;
}
