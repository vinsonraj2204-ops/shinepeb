import { Suspense, lazy, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { SectionHeading } from '../components/Section.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import IndustryCard from '../components/IndustryCard.jsx';
import CallToAction from '../components/CallToAction.jsx';
import { useSeo } from '../hooks/useSeo.js';
import { approach, industries, projects, reasons, services, stats } from '../data/content.js';
import { company } from '../lib/site.js';

const HeroScene = lazy(() => import('../components/three/HeroScene.jsx'));

const highlights = [
  'Structural design & engineering',
  'Pre-engineered building systems',
  'Steel fabrication & supply',
  'Erection & project management',
];

function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="hero-glow relative flex min-h-[100svh] items-center overflow-hidden text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 left-1/4 h-[30rem] w-[30rem] rounded-full bg-royal/20 blur-[130px]" aria-hidden="true" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-[42rem] rounded-full bg-cyan/10 blur-[120px]" aria-hidden="true" />

      {/* 3D composition */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      <div className="wrap relative z-10 pb-24 pt-36">
        <div className="max-w-3xl">
          <p className={`rise mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-cyan uppercase backdrop-blur ${loaded ? '' : 'opacity-0'}`} style={{ animationDelay: '80ms' }}>
            <span className="tick" aria-hidden="true" /> Pre-Engineered Building Solutions
          </p>
          <h1 className="text-[2.7rem] font-extrabold leading-[1.04] sm:text-6xl xl:text-[4.6rem]">
            <span className="block overflow-hidden"><span className={`rise block ${loaded ? '' : 'opacity-0'}`} style={{ animationDelay: '140ms' }}>Engineering</span></span>
            <span className="block overflow-hidden"><span className={`rise block text-gradient ${loaded ? '' : 'opacity-0'}`} style={{ animationDelay: '220ms' }}>Smarter Buildings</span></span>
            <span className="block overflow-hidden"><span className={`rise block ${loaded ? '' : 'opacity-0'}`} style={{ animationDelay: '300ms' }}>for Modern India.</span></span>
          </h1>
          <p className={`rise mt-7 max-w-xl text-lg leading-8 text-[#b9c9e4] ${loaded ? '' : 'opacity-0'}`} style={{ animationDelay: '380ms' }}>
            {company.name} designs, fabricates and erects pre-engineered steel buildings — engineered for speed, built to last, delivered across India.
          </p>
          <div className={`rise mt-10 flex flex-col gap-3 sm:flex-row ${loaded ? '' : 'opacity-0'}`} style={{ animationDelay: '460ms' }}>
            <Link to="/contact" className="btn btn-primary btn-lg">Start Your Project <ArrowRight size={17} /></Link>
            <Link to="/services" className="btn btn-outline-light btn-lg">Explore Services</Link>
          </div>
          <ul className={`rise mt-12 flex flex-wrap gap-x-7 gap-y-3 ${loaded ? '' : 'opacity-0'}`} style={{ animationDelay: '540ms' }}>
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm text-[#cfe0f5]"><Check size={15} className="text-cyan" />{h}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Scroll cue */}
      <a href="#overview" className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#7e93b8] uppercase transition hover:text-white md:flex" aria-label="Scroll to content">
        Scroll
        <ChevronDown size={16} className="animate-bounce" />
      </a>
    </section>
  );
}

export default function Home() {
  useSeo('', `${company.name} — ${company.tagline}. Pre-engineered building design, fabrication, supply and erection services from ${company.location}.`);
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <Hero />

      {/* Overview */}
      <section id="overview" className="section relative">
        <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <p className="mb-5 flex items-center gap-3 text-sm font-semibold text-accent"><span className="tick" aria-hidden="true" />Who we are</p>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-[2.6rem]">A building partner built on engineering, not guesswork.</h2>
            <div className="mt-6 space-y-5 leading-8 text-muted">
              <p>{company.name} is a pre-engineered building company based in {company.location}. We take structures from first drawings to final handover — design, fabrication, supply and erection under one roof.</p>
              <p>Our approach is deliberately simple: understand the requirement, engineer it properly, fabricate with precision, and erect safely. The result is a building that stands true to its drawings — and to your timeline.</p>
            </div>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-accent transition hover:gap-3.5">More about us <ArrowRight size={16} /></Link>
          </Reveal>
          <Reveal delay={120} className="relative">
            <div className="card overflow-hidden">
              <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80&auto=format&fit=crop" alt="Construction site with steel framework" loading="lazy" className="h-72 w-full object-cover sm:h-96" />
              <div className="grid grid-cols-3 divide-x divide-line">
                {stats.map((s) => (
                  <div key={s.label} className="p-5 text-center">
                    <p className="font-display text-2xl font-extrabold text-accent">{s.value}</p>
                    <p className="mt-1 text-xs leading-5 text-muted">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-band">
        <div className="wrap">
          <SectionHeading label="Services" title="Everything a building needs, under one roof"
            text="From structural calculations to final handover — engage us for a single discipline or an end-to-end delivery."
            action={<Link to="/services" className="btn btn-secondary shrink-0">All services <ArrowRight size={16} /></Link>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => <Reveal key={s.slug} delay={(i % 3) * 70}><ServiceCard service={s} /></Reveal>)}
            <Reveal className="sm:col-span-2 lg:col-span-1">
              <Link to="/contact" className="relative flex h-full min-h-56 flex-col justify-between overflow-hidden rounded-2xl bg-navy-deep p-7 text-white transition duration-500 hover:-translate-y-1.5">
                <div className="grid-lines absolute inset-0" aria-hidden="true" />
                <h3 className="relative text-2xl font-bold">Not sure where to start?</h3>
                <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan">Tell us your requirement <ArrowRight size={16} /></span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section">
        <div className="wrap">
          <SectionHeading label="Industries" title="Buildings shaped by the work inside them"
            text="We deliver PEB solutions across the sectors that keep India building."
            action={<Link to="/industries" className="btn btn-secondary shrink-0">All industries <ArrowRight size={16} /></Link>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.slice(0, 6).map((ind, i) => <Reveal key={ind.slug} delay={(i % 3) * 70}><IndustryCard industry={ind} index={i} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section bg-band">
        <div className="wrap">
          <SectionHeading label="Our approach" title="A clear path from drawing to handover" />
          <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map(({ title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 90} className="border-t-2 border-line pt-6">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft font-display text-lg font-extrabold text-accent">{i + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Portfolio */}
      <section className="section">
        <div className="wrap">
          <SectionHeading label="Portfolio" title="Concept projects that show how we think"
            text="Demonstration projects illustrating our approach — not client engagements."
            action={<Link to="/portfolio" className="btn btn-secondary shrink-0">View portfolio <ArrowRight size={16} /></Link>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => <Reveal key={p.slug} delay={i * 80}><ProjectCard project={p} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* Why choose us — dark band */}
      <section className="section relative overflow-hidden bg-navy-deep text-white">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="wrap relative">
          <SectionHeading dark label="Why choose us" title="Built on principles that outlast any single project" />
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ title, text }, i) => (
              <Reveal key={title} delay={(i % 3) * 70}>
                <span className="mb-5 block h-1 w-10 rounded-full bg-gradient-to-r from-royal to-cyan" aria-hidden="true" />
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#a9bce0]">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
