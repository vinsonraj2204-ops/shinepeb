import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/Section.jsx';
import CallToAction from '../components/CallToAction.jsx';
import Reveal from '../components/Reveal.jsx';
import { getServiceIcon } from '../components/ServiceCard.jsx';
import { services } from '../data/content.js';
import { useSeo } from '../hooks/useSeo.js';
import { company } from '../lib/site.js';

export default function Services() {
  useSeo('Services', `${company.name} offers structural design, pre-engineered buildings, steel fabrication, project management, cladding and digital engineering solutions.`);
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <PageHero label="Services" title="Everything a building needs, under one roof."
        text="From structural calculations to final handover — choose the support your project needs, or let us carry the whole journey." />

      <nav aria-label="Services on this page" className="border-b border-line bg-band">
        <ul className="wrap flex gap-2 overflow-x-auto py-4">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0">
              <Link to={`#${s.slug}`} className="btn btn-sm btn-secondary">{s.title}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap py-10">
        {services.map((service, idx) => {
          const Icon = getServiceIcon(service.icon);
          const flip = idx % 2 === 1;
          return (
            <section key={service.id ?? service.slug} id={service.slug} className="grid items-center gap-8 border-b border-line py-16 last:border-b-0 lg:grid-cols-2 lg:gap-16">
              <Reveal className={flip ? 'lg:order-2' : ''}>
                <div className="relative overflow-hidden rounded-3xl border border-line">
                  {service.image && (
                    <img src={service.image} alt={`${service.title} — ${company.name}`} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-[1.03]" />
                  )}
                  <span className="absolute top-5 left-5 grid h-14 w-14 place-items-center rounded-2xl bg-navy-deep/80 text-cyan backdrop-blur"><Icon size={26} /></span>
                </div>
              </Reveal>
              <Reveal delay={100} className={flip ? 'lg:order-1' : ''}>
                <h2 className="text-3xl font-extrabold">{service.title}</h2>
                <p className="mt-4 text-lg font-medium text-accent">{service.summary}</p>
                <p className="mt-4 leading-8 whitespace-pre-line text-muted">{service.description}</p>
                {service.features?.length > 0 && (
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm leading-6 text-muted"><Check size={17} className="mt-0.5 shrink-0 text-accent" />{f}</li>
                    ))}
                  </ul>
                )}
                <Link to={`/contact?service=${encodeURIComponent(service.title)}`} className="btn btn-primary mt-9">
                  Discuss this service <ArrowRight size={16} />
                </Link>
              </Reveal>
            </section>
          );
        })}
      </div>

      <CallToAction />
    </>
  );
}
