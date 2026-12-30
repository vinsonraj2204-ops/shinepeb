import { useState } from 'react';
import { ArrowRight, Briefcase, Check, MapPin, Send } from 'lucide-react';
import { PageHero, SectionHeading } from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import Field from '../components/Field.jsx';
import CallToAction from '../components/CallToAction.jsx';
import { jobs } from '../data/content.js';
import { company } from '../lib/site.js';
import { useSeo } from '../hooks/useSeo.js';

const culture = [
  { title: 'Engineering-first culture', text: 'Calculations, drawings and details come before promises. We hire people who care about getting them right.' },
  { title: 'Ownership', text: 'Every project has a name on it. We expect our people to own outcomes, not just tasks.' },
  { title: 'Site-to-office connection', text: 'Our engineers spend time on site, so designs stay practical and crews stay aligned.' },
  { title: 'Growth', text: 'Structured mentoring and exposure to varied project types help careers grow with the company.' },
];

const emptyApplication = { name: '', email: '', phone: '', role: '', experience: '', message: '', website: '' };

function ApplicationForm({ role }) {
  const [values, setValues] = useState({ ...emptyApplication, role });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const set = (event) => {
    const { name, value } = event.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const found = {};
    if (values.name.trim().length < 2) found.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) found.email = 'Enter a valid email address.';
    if (!values.role) found.role = 'Choose a role.';
    setErrors(found);
    if (Object.keys(found).length) return;
    // Demonstration site: no backend is connected, so nothing is transmitted.
    setStatus('demo');
  };

  if (status === 'demo') {
    return (
      <div role="status" className="rounded-2xl border border-line bg-band p-8 text-center">
        <Briefcase size={40} className="mx-auto text-accent" />
        <h3 className="mt-4 text-xl font-extrabold">Demo application form</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">
          This is a demonstration website — your application was <strong>not sent</strong> and no data was stored.
          {company.email ? <> To apply for real, email your resume to <a className="font-semibold text-accent hover:underline" href={`mailto:${company.email}`}>{company.email}</a>.</> : ' Please contact us through the Contact page.'}
        </p>
        <button type="button" className="btn btn-secondary btn-sm mt-6" onClick={() => { setStatus('idle'); setValues({ ...emptyApplication, role }); }}>Close</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field label="Name" required error={errors.name}><input name="name" value={values.name} onChange={set} className="field" autoComplete="name" maxLength={100} /></Field>
      <Field label="Email" required error={errors.email}><input name="email" type="email" value={values.email} onChange={set} className="field" autoComplete="email" maxLength={254} /></Field>
      <Field label="Phone"><input name="phone" type="tel" value={values.phone} onChange={set} className="field" autoComplete="tel" maxLength={30} /></Field>
      <Field label="Role" required error={errors.role}>
        <select name="role" value={values.role} onChange={set} className="field">
          <option value="">Select a role</option>
          {jobs.map((j) => <option key={j.slug} value={j.title}>{j.title}</option>)}
        </select>
      </Field>
      <Field label="Experience" error={errors.experience}>
        <select name="experience" value={values.experience} onChange={set} className="field">
          <option value="">Select…</option>
          <option>Fresher</option>
          <option>1–3 years</option>
          <option>3–6 years</option>
          <option>6+ years</option>
        </select>
      </Field>
      <Field label="Message" className="sm:col-span-2" hint={`${values.message.length} / 2000`}>
        <textarea name="message" rows={4} value={values.message} onChange={set} className="field resize-y" maxLength={2000} placeholder="Tell us about your experience and why this role interests you." />
      </Field>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set} /></label>
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary">Submit application <Send size={15} /></button>
        <p className="mt-3 text-[13px] text-muted">Demonstration form — submissions are not transmitted on this preview site.</p>
      </div>
    </form>
  );
}

export default function Careers() {
  useSeo('Careers', `Join ${company.name} in ${company.location}. Explore roles in structural engineering, PEB detailing, site execution and project coordination.`);
  const [openSlug, setOpenSlug] = useState(null);

  return (
    <>
      <PageHero label="Careers" title="Build your career on buildings that matter."
        text={`Join ${company.name} in ${company.location}. We are looking for engineers and coordinators who care about precision, safety and craft.`} />

      <section className="section">
        <div className="wrap">
          <SectionHeading label="Life at Shinepeb" title="How we work" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {culture.map((c, i) => (
              <Reveal key={c.title} delay={i * 80} className="card card-hover p-7">
                <Check size={20} className="text-accent" />
                <h3 className="mt-4 font-bold">{c.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-band">
        <div className="wrap">
          <SectionHeading label="Open roles" title="Current opportunities" text="Sample listings shown for demonstration — contact us for live vacancies." />
          <div className="space-y-4">
            {jobs.map((job, i) => {
              const open = openSlug === job.slug;
              return (
                <Reveal key={job.slug} delay={i * 60} className="card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenSlug(open ? null : job.slug)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left transition hover:bg-band sm:p-7"
                  >
                    <div>
                      <h3 className="text-xl font-bold">{job.title}</h3>
                      <p className="mt-1.5 text-sm text-muted">{job.summary}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="chip"><Briefcase size={12} className="mr-1 inline" />{job.type}</span>
                        <span className="chip"><MapPin size={12} className="mr-1 inline" />{job.location}</span>
                      </div>
                    </div>
                    <ArrowRight size={20} className={`shrink-0 text-accent transition duration-300 ${open ? 'rotate-90' : ''}`} />
                  </button>
                  {open && (
                    <div className="border-t border-line p-6 sm:p-7">
                      <h4 className="text-sm font-bold tracking-wide text-muted uppercase">What you will do</h4>
                      <ul className="mt-3 space-y-2">
                        {job.responsibilities.map((r) => <li key={r} className="flex gap-3 text-sm leading-6 text-muted"><Check size={16} className="mt-0.5 shrink-0 text-accent" />{r}</li>)}
                      </ul>
                      <div className="mt-7 max-w-2xl">
                        <h4 className="mb-5 text-sm font-bold tracking-wide text-muted uppercase">Apply — demonstration form</h4>
                        <ApplicationForm role={job.title} />
                      </div>
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CallToAction title="Don’t see your role?" text="We are always interested in hearing from engineers, detailers and project professionals." />
    </>
  );
}
