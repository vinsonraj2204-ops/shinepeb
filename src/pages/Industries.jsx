import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero, SectionHeading } from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import CallToAction from '../components/CallToAction.jsx';
import { industries } from '../data/content.js';
import { useSeo } from '../hooks/useSeo.js';
import { company } from '../lib/site.js';

export default function Industries() {
  useSeo('Industries', `Pre-engineered building solutions for warehousing, manufacturing, commercial, agro, institutional and sports sectors — from ${company.location}.`);
  return (
    <>
      <PageHero label="Industries" title="Sectors we build for."
        text="Different industries raise different buildings. Our engineering adapts to the work inside — not the other way around." />

      <section className="section">
        <div className="wrap">
          <SectionHeading label="Sectors" title="Where our buildings work hardest" />
          <div className="grid gap-5 md:grid-cols-2">
            {industries.map((ind, i) => (
              <Reveal key={ind.slug} id={ind.slug} delay={(i % 2) * 80} className="card card-hover group scroll-mt-28 overflow-hidden">
                <div className="relative h-64 overflow-hidden sm:h-72">
                  <img src={ind.image} alt={ind.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-transparent" aria-hidden="true" />
                  <h2 className="absolute bottom-5 left-6 text-2xl font-extrabold text-white">{ind.title}</h2>
                </div>
                <div className="p-7">
                  <p className="leading-7 text-muted">{ind.summary}</p>
                  <ul className="mt-5 space-y-2.5">
                    {ind.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-6 text-muted"><Check size={16} className="mt-0.5 shrink-0 text-accent" />{p}</li>
                    ))}
                  </ul>
                  <Link to={`/contact?service=${encodeURIComponent('Pre-Engineered Buildings')}`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition hover:gap-2.5">
                    Discuss your project <ArrowRight size={15} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CallToAction title="Your industry has specific demands." text="Tell us what the building needs to do — loads, spans, environment, timeline. We will engineer around it." />
    </>
  );
}
