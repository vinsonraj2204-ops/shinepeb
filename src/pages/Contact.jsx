import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CircleCheck, Info, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PageHero } from '../components/Section.jsx';
import Field from '../components/Field.jsx';
import { services } from '../data/content.js';
import { company } from '../lib/site.js';
import { validateContact } from '../lib/validate.js';
import { useSeo } from '../hooks/useSeo.js';

const OTHER = 'General enquiry';
const empty = { name: '', email: '', phone: '', company: '', service: '', message: '', website: '' };

export default function Contact() {
  useSeo('Contact', `Contact ${company.name} in ${company.location}. Tell us about your building project and we will respond with a practical next step.`);
  const [params] = useSearchParams();
  const [values, setValues] = useState(() => ({ ...empty, service: params.get('service') || '' }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const formRef = useRef(null);

  const serviceOptions = [...new Set([...services.map((s) => s.title), OTHER])];

  const set = (event) => {
    const { name, value } = event.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const focusFirst = (found) => {
    const first = Object.keys(empty).find((key) => found[key]);
    if (first) formRef.current?.elements.namedItem(first)?.focus();
  };

  const submit = (event) => {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) return focusFirst(found);
    // Demonstration site: no backend is connected, so nothing is transmitted.
    setStatus('demo');
    return undefined;
  };

  const details = [
    company.email && { icon: Mail, label: 'Email', value: company.email, href: `mailto:${company.email}` },
    company.phone && { icon: Phone, label: 'Phone', value: company.phone, href: `tel:${company.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: 'Location', value: company.address },
  ].filter(Boolean);

  return (
    <>
      <PageHero label="Contact" title="Let’s talk about your building."
        text="Share your requirement — site, span, timeline and budget. The more context you give, the more useful our reply can be." />
      <section className="py-16 sm:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <h2 className="text-2xl font-extrabold">What happens next</h2>
            <ol className="mt-6 space-y-5">
              {['We review your requirement and note any questions.', 'We contact you to understand site, scope and timeline.', 'We share a practical proposal and next step.'].map((step) => (
                <li key={step} className="flex gap-4 leading-7 text-muted"><span className="tick mt-2 shrink-0" aria-hidden="true" />{step}</li>
              ))}
            </ol>
            {details.length > 0 && (
              <ul className="mt-10 space-y-5 border-t border-line pt-8">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent"><Icon size={19} /></span>
                    <div className="min-w-0"><p className="text-sm text-muted">{label}</p>{href ? <a href={href} className="font-semibold break-all transition hover:text-accent">{value}</a> : <p className="font-semibold">{value}</p>}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="card rounded-3xl p-6 sm:p-10">
            {status === 'demo' ? (
              <div role="status" className="py-10 text-center">
                <Info size={48} className="mx-auto text-accent" />
                <h2 className="mt-5 text-2xl font-extrabold">Demo contact form</h2>
                <p className="mx-auto mt-3 max-w-md leading-7 text-muted">
                  Your details passed validation, but this is a demonstration website — <strong className="text-ink">nothing was sent</strong> and no data was stored.
                  {company.email ? <> To reach us, please email <a className="font-semibold text-accent hover:underline" href={`mailto:${company.email}`}>{company.email}</a>.</> : ' Please use the contact details shown on this page.'}
                </p>
                <button type="button" className="btn btn-secondary mt-8" onClick={() => setStatus('idle')}>Back to form</button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" required error={errors.name}><input name="name" value={values.name} onChange={set} className="field" autoComplete="name" maxLength={100} /></Field>
                <Field label="Email" required error={errors.email}><input name="email" type="email" value={values.email} onChange={set} className="field" autoComplete="email" maxLength={254} /></Field>
                <Field label="Phone" error={errors.phone}><input name="phone" type="tel" value={values.phone} onChange={set} className="field" autoComplete="tel" maxLength={30} /></Field>
                <Field label="Company" error={errors.company}><input name="company" value={values.company} onChange={set} className="field" autoComplete="organization" maxLength={120} /></Field>
                <Field label="Service interest" required error={errors.service} className="sm:col-span-2">
                  <select name="service" value={values.service} onChange={set} className="field">
                    <option value="">Select a service</option>
                    {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </Field>
                <Field label="Project details" required error={errors.message} className="sm:col-span-2" hint={`${values.message.length} / 3000`}>
                  <textarea name="message" rows={6} value={values.message} onChange={set} className="field resize-y" maxLength={3000} placeholder="Tell us about your site, the building you need, approximate size, timeline and location." />
                </Field>
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label>Website<input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set} /></label>
                </div>
                {Object.keys(errors).length > 0 && <p role="alert" className="rounded-xl border border-danger/40 bg-danger/5 p-3.5 text-sm text-danger sm:col-span-2">Please review the highlighted fields and try again.</p>}
                <div className="sm:col-span-2">
                  <button type="submit" className="btn btn-primary w-full sm:w-auto">
                    Send message <Send size={15} />
                  </button>
                  <p className="mt-4 flex items-center gap-2 text-[13px] text-muted"><CircleCheck size={14} className="text-success" /> Demonstration form — submissions are validated but not transmitted on this preview site.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
