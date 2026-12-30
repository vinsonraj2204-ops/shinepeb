import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <Link to={`/portfolio/${project.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-navy">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} — concept project`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
          />
        ) : (
          <div className="slant-lines grid h-full w-full place-items-center">
            <img src="/brand/mark-dark.png" alt="" className="w-20 opacity-60" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent" aria-hidden="true" />
        {project.isConcept && (
          <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy backdrop-blur">Concept project</span>
        )}
        <span className="absolute right-4 bottom-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white opacity-0 backdrop-blur transition duration-500 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-semibold text-accent">{project.category}</p>
        <h3 className="mt-2 text-xl font-bold transition group-hover:text-accent">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {(project.technologies ?? []).slice(0, 3).map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
      </div>
    </Link>
  );
}
