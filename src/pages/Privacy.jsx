import { PageHero } from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import { company } from '../lib/site.js';
import { useSeo } from '../hooks/useSeo.js';

export default function Privacy() {
  useSeo('Privacy Policy', `How ${company.name} handles information submitted through this website.`, { noindex: true });
  return (
    <>
      <PageHero label="Legal" title="Privacy Policy."
        text="This demonstration website collects no personal data. This page explains how the final site will handle your information." />
      <section className="section">
        <Reveal className="wrap max-w-3xl space-y-8 leading-8 text-muted">
          <div>
            <h2 className="text-xl font-extrabold text-ink">This is a demonstration website</h2>
            <p className="mt-3">The forms on this site are demonstrations. They validate input but do not transmit or store any data you enter. No analytics or tracking scripts are used on this preview.</p>
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-ink">Information we may collect</h2>
            <p className="mt-3">When the production website launches, contact and application forms will collect the details you choose to provide — such as your name, email address, phone number and project requirements — solely to respond to your enquiry.</p>
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-ink">How we use information</h2>
            <p className="mt-3">Enquiry details are used only to review your requirement and contact you about it. We do not sell or share personal information with third parties for marketing purposes.</p>
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-ink">Your choices</h2>
            <p className="mt-3">You may request access to, correction of, or deletion of any personal information we hold about you by contacting us at {company.email || 'the email address published on our Contact page'}.</p>
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-ink">Contact</h2>
            <p className="mt-3">Questions about this policy can be sent to {company.address}. This policy will be updated before the production launch.</p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
