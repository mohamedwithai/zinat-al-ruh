'use client';

import { useState } from 'react';
import { Reveal } from './Reveal';
import { track } from '@/lib/track';

// Web3Forms delivers straight to the mailbox registered against this key.
// The access key is public by design (Web3Forms documents that it may be
// shared in client-side code), so the form posts from the browser and the
// site stays a pure static export — no server route, no secrets to manage.
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
// This key is safe to commit: Web3Forms access keys are public by design and
// are meant to be embedded in client-side code. It identifies the form, not
// the account, and cannot be used to read submissions or change settings.
// Hardcoded deliberately: a build-time env var made the form fail silently
// whenever a host was misconfigured, which is the wrong failure mode for a
// site handed over without ongoing maintenance.
const ACCESS_KEY = '243d9c96-723a-455b-8eec-884612e5b65b';

export default function Enquiry() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot: silently accept bot submissions without sending anything.
    // `botcheck` is Web3Forms' native honeypot name, so it is also rejected
    // server-side and is stripped from the notification email.
    if ((formData.get('botcheck') as string)?.trim()) {
      setSent(true);
      form.reset();
      return;
    }

    setSending(true);
    setSent(false);
    setError('');

    // One line each, so nothing typed can add lines or headers to the email.
    const oneLine = (v: FormDataEntryValue | null, max: number) =>
      String(v || '').replace(/[\r\n\t]+/g, ' ').replace(/[<>]/g, '').trim().slice(0, max);
    const name = oneLine(formData.get('name'), 80);
    const email = oneLine(formData.get('email'), 120);
    formData.set('name', name);
    formData.set('email', email);
    formData.set('phone', oneLine(formData.get('phone'), 30));
    formData.set('message', String(formData.get('message') || '').slice(0, 3000));

    // Optional fields: send a readable placeholder rather than an empty row,
    // so the notification email never shows a blank value to the client.
    for (const field of ['phone', 'service', 'message'] as const) {
      if (!((formData.get(field) as string) || '').trim()) {
        formData.set(field, 'Not provided');
      }
    }

    formData.append('access_key', ACCESS_KEY);
    formData.append('subject', `New website enquiry from ${name || 'the website'}`);
    formData.append('from_name', 'Zinat Al Ruh Website');
    formData.append('replyto', email);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const contentType = response.headers.get('content-type') || '';
      const result = contentType.includes('application/json')
        ? ((await response.json()) as { success?: boolean; message?: string })
        : { success: false, message: 'Unable to send your enquiry right now.' };

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send your enquiry right now.');
      }

      track('generate_lead', { method: 'enquiry_form', location: 'enquiry', service: String(formData.get('service') || '') });
      setSent(true);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send your enquiry right now.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="enquiry" className="section" data-section="enquiry">
      <div className="max-w-[1500px] w-full mx-auto">
        <Reveal className="eyebrow" >
          <span style={{ display: 'inline-block', marginBottom: 28 }}>PROJECT ENQUIRY</span>
        </Reveal>
        <Reveal className="enquiry-wrap">
          <div className="enquiry-left">
            <h2 className="font-display text-[clamp(34px,4.2vw,60px)] leading-[1.05] font-light">
              Start Your
              <br />
              <em className="text-[var(--gold-warm)]">Project Enquiry.</em>
            </h2>
            <p className="mt-6 text-[14px] leading-[1.85] text-[var(--ink-dim)] max-w-sm">
              Fill in the form and our team will respond within one business day with a clear next
              step — no pressure, no obligation.
            </p>
            <div className="enquiry-detail-list mt-10">
              <div className="enq-detail">
                <span className="enq-dot" />Residential &amp; Commercial Fit-Out
              </div>
              <div className="enq-detail">
                <span className="enq-dot" />Glass, Joinery &amp; Technical Works
              </div>
              <div className="enq-detail">
                <span className="enq-dot" />Design Consultation &amp; 3D Visualisation
              </div>
            </div>
          </div>

          <form className="enquiry-form" onSubmit={onSubmit}>
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="enq-honeypot"
            />
            <div className="enq-row">
              <div className="enq-field">
                <label className="enq-label" htmlFor="enq-name">Full Name</label>
                <input className="enq-input" id="enq-name" name="name" type="text" placeholder="Your name" autoComplete="name" maxLength={80} required />
              </div>
              <div className="enq-field">
                <label className="enq-label" htmlFor="enq-email">Email Address</label>
                <input className="enq-input" id="enq-email" name="email" type="email" placeholder="your@email.com" autoComplete="email" maxLength={120} required />
              </div>
            </div>
            <div className="enq-row">
              <div className="enq-field">
                <label className="enq-label" htmlFor="enq-phone">Contact Number</label>
                <input className="enq-input" id="enq-phone" name="phone" type="tel" placeholder="+971 xx xxx xxxx" autoComplete="tel" maxLength={30} />
              </div>
              <div className="enq-field">
                <label className="enq-label" htmlFor="enq-service">Service Required</label>
                <div className="enq-select-wrap">
                  <select className="enq-input enq-select" id="enq-service" name="service" defaultValue="">
                    <option value="" disabled>Select a service</option>
                    <option value="Design Consultation">Design Consultation</option>
                    <option value="Fit-Out Work">Fit-Out Work</option>
                    <option value="Glass Work">Glass Work</option>
                    <option value="Joinery Work">Joinery Work</option>
                  </select>
                  <svg className="enq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="enq-field enq-field-full">
              <label className="enq-label" htmlFor="enq-message">Message</label>
              <textarea
                className="enq-input enq-textarea"
                id="enq-message"
                name="message"
                maxLength={3000}
                rows={5}
                placeholder="Tell us about your project — space type, size, timeline, or anything you'd like us to know."
              />
            </div>

            {error ? <p className="enq-error" role="alert">{error}</p> : null}

            {!sent ? (
              <div className="enq-footer">
                <button type="submit" className="cta-btn solid enq-submit" disabled={sending}>
                  {sending ? 'Sending…' : <>Send Enquiry <span className="arrow" /></>}
                </button>
                <p className="enq-note">We respond within 1 business day.</p>
              </div>
            ) : (
              <div className="enq-success" style={{ display: 'flex' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--gold-bright)" strokeWidth="1.5" width="28" height="28">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--ink)' }}>Enquiry received — thank you.</div>
                  <div style={{ fontSize: 13, color: 'var(--ink-dim)', marginTop: 4 }}>
                    Our team will be in touch within one business day.
                  </div>
                </div>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
