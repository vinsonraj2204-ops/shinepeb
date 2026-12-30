import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, Target } from 'lucide-react';
import { PageHero, SectionHeading } from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import CallToAction from '../components/CallToAction.jsx';
import { approach, mission, values, vision } from '../data/content.js';
import { company } from '../lib/site.js';
import { useSeo } from '../hooks/useSeo.js';

export default function About() {
  useSeo('About', `Learn about ${company.name} — our mission, vision, values and approach to pre-engineered building solutions from ${company.location}.`);
  return (
    <>
      <PageHero label={`About ${company.shortName}`} title="Engineering with a clear purpose."
        text={`We are a pre-engineered building company based in ${company.location}, helping businesses raise structures that are sound, fast to build and built to last.`} />

      <section className="section">
        <Reveal className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
          <h2 className="text-3xl font-extrabold leading-tight sm:text-[2.6rem]">Company overview</h2>
          <div className="space-y-5 leading-8 text-muted">
            <p>{company.name} works across structural design and engineering, pre-engineered building systems, steel fabrication, building envelopes and complete project execution.</p>
            <p>We believe a building project succeeds when engineering, fabrication and site execution work as one team. That is why we keep the whole journey in-house — from first calculations to final handover.</p>
            <p>Based in Hyderabad, we serve clients across India with a focus on clear communication, honest timelines and structures engineered for real-world conditions.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 font-semibold text-accent transition hover:gap-3.5">Talk to our team <ArrowRight size={16} /></Link>
          </div>
        </Reveal>
      </section>

      <section className="section bg-band">
        <div className="wrap grid gap-5 lg:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-2xl bg-navy-deep p-8 text-white sm:p-12">
            <div className="grid-lines absolute inset-0" aria-hidden="true" />
            <Compass size={32} className="relative text-cyan" />
            <h2 className="relative mt-8 text-2xl font-extrabold">Our mission</h2>
            <p className="relative mt-4 text-lg leading-8 text-[#b9c9e4]">{mission}</p>
          </Reveal>
          <Reveal delay={90} className="card rounded-2xl p-8 sm:p-12">
            <Eye size={32} className="text-accent" />
            <h2 className="mt-8 text-2xl font-extrabold">Our vision</h2>
            <p className="mt-4 text-lg leading-8 text-muted">{vision}</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeading label="How we work" title="Our approach" text="A disciplined process keeps every project predictable — from first sketch to handover." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map(({ title, text }, i) => (
              <Reveal key={title} delay={i * 80} className="card card-hover p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft font-display text-lg font-extrabold text-accent">{i + 1}</span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-band">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <img src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&q=80&auto=format&fit=crop" alt="Engineer reviewing structural drawings" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
          </Reveal>
          <Reveal delay={120}>
            <p className="mb-5 flex items-center gap-3 text-sm font-semibold text-accent"><span className="tick" aria-hidden="true" />Values</p>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-[2.4rem]">What we hold ourselves to</h2>
            <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {values.map((v) => (
                <li key={v.title} className="border-l-2 border-accent/40 pl-4">
                  <h3 className="font-bold">{v.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{v.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="relative overflow-hidden rounded-3xl bg-navy-deep p-10 text-white sm:p-14">
            <div className="grid-lines absolute inset-0" aria-hidden="true" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <Target size={30} className="text-cyan" />
                <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">Where we are based</h2>
                <p className="mt-3 leading-7 text-[#b9c9e4]">{company.name} operates from {company.address}. Our projects span India, and our team is set up to support sites wherever your building needs to rise.</p>
              </div>
              <Link to="/contact" className="btn btn-light shrink-0">Get in touch <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CallToAction title="Let’s build your next structure." />
    </>
  );
}
