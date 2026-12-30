import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { navLinks } from '../lib/site.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? 'border-b border-line bg-bg/85 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'}`}>
      <div className="wrap flex h-[76px] items-center justify-between gap-4">
        <Link to="/" onClick={() => setOpen(false)} aria-label="SHINEPEB SOLUTIONS home" className="transition hover:opacity-80">
          <Logo onDark={!solid} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active text-ink' : 'text-muted hover:text-ink'}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle className={solid ? '' : 'border-white/20 text-white hover:border-white/50 hover:text-white'} />
          <Link to="/contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Let’s Talk <ArrowUpRight size={15} />
          </Link>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`grid h-10 w-10 place-items-center rounded-full border transition ${solid ? 'border-line text-ink' : 'border-white/20 text-white'}`}>
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 top-[76px] z-40 flex flex-col bg-navy-deep text-white transition-all duration-500 lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
      >
        <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center gap-1 py-8">
          {navLinks.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `border-b border-white/10 py-4 font-display text-3xl font-bold transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} ${isActive ? 'text-cyan' : 'text-white'}`
              }
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className={`btn btn-light mt-8 w-fit transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
            style={{ transitionDelay: open ? '460ms' : '0ms' }}
          >
            Let’s Talk <ArrowUpRight size={16} />
          </Link>
        </nav>
        <div className="wrap pb-10">
          <Logo onDark className="opacity-70" />
        </div>
      </div>
    </header>
  );
}
