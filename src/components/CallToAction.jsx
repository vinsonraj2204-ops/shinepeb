import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal.jsx';
import Logo from './Logo.jsx';

export default function CallToAction({ title = 'Have a building to raise?', text = 'Tell us about your project — site, span, timeline and budget. We will respond with a practical way forward.' }) {
  return (
    <section className="section">
      <Reveal className="wrap">
        <div className="relative overflow-hidden rounded-3xl bg-navy-deep px-7 py-16 text-white sm:px-14">
          <div className="grid-lines absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-royal/30 blur-[90px]" aria-hidden="true" />
          <Logo onDark className="relative mb-10 opacity-80" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-extrabold sm:text-[2.6rem]">{title}</h2>
            <p className="mt-4 leading-7 text-[#b9c9e4]">{text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn btn-light">Let’s Talk About Your Project <ArrowRight size={16} /></Link>
              <Link to="/portfolio" className="btn btn-outline-light">See our work</Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
