import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import CallToAction from '../components/CallToAction.jsx';
import { projects } from '../data/content.js';
import { useSeo } from '../hooks/useSeo.js';
import NotFound from './NotFound.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  useSeo(project?.title, project?.summary, { noindex: !project });

  if (!project) return <NotFound />;

  const facts = [['Category', project.category], ['Year', project.year], ['Client', project.client]].filter(([, v]) => v);

  return (
    <article>
      <div className="wrap pt-12">
        <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:gap-3"><ArrowLeft size={16} /> All projects</Link>
        <div className="rise mt-8 max-w-3xl">
          {project.isConcept && <p className="chip mb-4">Concept project — a demonstration, not client work</p>}
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">{project.title}</h1>
          <p className="mt-5 text-lg leading-8 text-muted">{project.summary}</p>
        </div>
        <div className="mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-navy">
          <img src={project.image} alt={`${project.title} — concept project`} className="h-full w-full object-cover" />
        </div>
      </div>
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
        <div>
          <h2 className="text-2xl font-extrabold">Project details</h2>
          <p className="mt-5 leading-8 whitespace-pre-line text-muted">{project.description}</p>
        </div>
        <aside className="card self-start p-7">
          <dl className="space-y-5">
            {facts.map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>)}
            <div>
              <dt className="text-sm text-muted">Systems</dt>
              <dd className="mt-3 flex flex-wrap gap-2">{project.technologies?.map((t) => <span key={t} className="chip">{t}</span>)}</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-col gap-3">
            <Link to="/contact" className="btn btn-primary">Build something similar <ArrowRight size={16} /></Link>
          </div>
        </aside>
      </div>
      <CallToAction />
    </article>
  );
}
