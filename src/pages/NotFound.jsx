import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSeo } from '../hooks/useSeo.js';
import { company } from '../lib/site.js';

export default function NotFound() {
  useSeo('Page not found', 'The page you are looking for does not exist.', { noindex: true });
  return (
    <section className="wrap grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <p className="font-display text-7xl font-extrabold text-accent">404</p>
        <h1 className="mt-4 text-3xl font-extrabold">Page not found</h1>
        <p className="mt-3 text-muted">The link may be outdated, or the page may have moved.</p>
        <Link to="/" className="btn btn-primary mt-8">Back to home <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}
