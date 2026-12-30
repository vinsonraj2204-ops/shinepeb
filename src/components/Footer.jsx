import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo.jsx';
import { company, navLinks, socials } from '../lib/site.js';
import { services } from '../data/content.js';

export default function Footer() {
  const linkClass = 'text-sm text-[#9db0c9] transition hover:text-white';

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      <div className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-royal/60 to-transparent" />
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_1fr_1.1fr]">
        <div>
          <Logo onDark />
          <p className="mt-5 max-w-xs text-sm leading-7 text-[#9db0c9]">
            {company.tagline}. Pre-engineered building solutions designed, fabricated and erected for businesses across India.
          </p>
          <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-[#6d80a3] uppercase">{company.location}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-bold tracking-wide">Company</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => <li key={link.to}><Link className={linkClass} to={link.to}>{link.label}</Link></li>)}
            <li><Link className={linkClass} to="/privacy">Privacy Policy</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold tracking-wide">Services</h2>
          <ul className="mt-5 space-y-3">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}><Link className={linkClass} to={`/services#${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-wide">Get in touch</h2>
          <ul className="mt-5 space-y-3.5">
            {company.email && <li><a className={`${linkClass} flex items-center gap-2.5 break-all`} href={`mailto:${company.email}`}><Mail size={15} className="shrink-0 text-cyan" />{company.email}</a></li>}
            {company.phone && <li><a className={`${linkClass} flex items-center gap-2.5`} href={`tel:${company.phone.replace(/\s/g, '')}`}><Phone size={15} className="text-cyan" />{company.phone}</a></li>}
            <li className="flex items-center gap-2.5 text-sm text-[#9db0c9]"><MapPin size={15} className="shrink-0 text-cyan" />{company.address}</li>
            <li><Link className={`${linkClass} inline-flex items-center gap-1.5 font-semibold text-white`} to="/contact">Start a conversation <ArrowUpRight size={14} /></Link></li>
            {socials.map((s) => <li key={s.label}><a className={linkClass} href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col justify-between gap-3 py-6 text-xs text-[#6d80a3] sm:flex-row">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <p>Designed & built with precision — {company.location}</p>
        </div>
      </div>
    </footer>
  );
}
