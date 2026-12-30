import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PageHero } from '../components/Section.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import CallToAction from '../components/CallToAction.jsx';
import { EmptyState } from '../components/States.jsx';
import { projects } from '../data/content.js';
import { useSeo } from '../hooks/useSeo.js';
import { company } from '../lib/site.js';

export default function Portfolio() {
  useSeo('Portfolio', `Browse ${company.name} concept projects across warehousing, industrial, commercial, agro, cold-chain and sports sectors.`);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], []);

  const needle = query.trim().toLowerCase();
  const visible = projects.filter((p) =>
    (category === 'All' || p.category === category)
    && (!needle || [p.title, p.summary, ...(p.technologies ?? [])].join(' ').toLowerCase().includes(needle)));

  return (
    <>
      <PageHero label="Portfolio" title="Concept projects that show how we think."
        text="Demonstration projects illustrating our approach across sectors. These are concepts, not client engagements." />

      <section className="py-16 sm:py-20">
        <div className="wrap">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}
                  className={`btn btn-sm ${category === c ? 'btn-primary' : 'btn-secondary'}`}>{c}</button>
              ))}
            </div>
            <label className="relative block lg:w-80">
              <span className="sr-only">Search projects or technologies</span>
              <Search size={17} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} className="field field-pill" placeholder="Search projects or systems" />
            </label>
          </div>

          {visible.length === 0 ? (
            <EmptyState title="No projects match your filters.">
              <button type="button" className="btn btn-secondary btn-sm mt-3" onClick={() => { setCategory('All'); setQuery(''); }}>Clear filters</button>
            </EmptyState>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((p) => <div key={p.slug} className="rise"><ProjectCard project={p} /></div>)}
            </div>
          )}
          <p role="status" className="sr-only">{visible.length} projects shown</p>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
