import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';

export default function IndustryCard({ industry, index = 0 }) {
  return (
    <Link
      to={`/industries#${industry.slug}`}
      className="card card-hover group relative block h-80 overflow-hidden sm:h-96"
      aria-label={`${industry.title} — learn more`}
    >
      <img
        src={industry.image}
        alt={industry.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.07]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/45 to-navy-deep/10 transition duration-500 group-hover:from-navy-deep/95" aria-hidden="true" />
      <div className="relative flex h-full flex-col justify-end p-6 sm:p-8">
        <span className="mb-3 grid h-11 w-11 translate-y-3 place-items-center rounded-xl bg-white/10 text-cyan opacity-0 backdrop-blur transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={19} />
        </span>
        <h3 className="text-2xl font-extrabold text-white transition duration-300 group-hover:text-cyan">{industry.title}</h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-[#b9c9e4] opacity-0 transition duration-500 group-hover:opacity-100">
          {industry.summary}
        </p>
        <ul className="mt-3 hidden flex-wrap gap-2 group-hover:flex">
          {industry.points.slice(0, 2).map((p) => (
            <li key={p} className="chip border-white/15! bg-white/10! text-[#cfe0f5]!"><Check size={12} className="mr-1 inline text-cyan" />{p}</li>
          ))}
        </ul>
      </div>
      <span aria-hidden="true" className="absolute top-5 left-6 font-display text-sm font-bold text-white/30">{String(index + 1).padStart(2, '0')}</span>
    </Link>
  );
}
