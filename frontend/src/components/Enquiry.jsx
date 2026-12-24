import React, { useMemo, useState } from 'react';
import { CALENDLY_URL } from '../config/booking';

const PROJECT_TYPES = [
  'SaaS MVP',
  'AI / RAG feature',
  'CRM / dashboard / WhatsApp automation',
  'End-to-end MERN build',
  'Something else',
];

function formatBudget(form) {
  const val = form.budget.trim();
  if (!val) return '';
  const symbol = form.currency === 'USD' ? '$' : '₹';
  return `${symbol} ${val}`;
}

function buildMessage(form) {
  const lines = [
    "Hi Saiyam, I found your portfolio and I'd like to talk about a project.",
    '',
    `Name: ${form.name.trim()}`,
    `Contact: ${form.contact.trim()}`,
    `Project type: ${form.type}`,
  ];
  const budgetText = formatBudget(form);
  if (budgetText) lines.push(`Budget: ${budgetText}`);
  if (form.timeline.trim()) lines.push(`Timeline: ${form.timeline.trim()}`);
  lines.push('', "What I'm building:", form.brief.trim());
  return lines.join('\n');
}

export default function Enquiry() {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    type: 'SaaS MVP',
    currency: 'INR',
    budget: '',
    timeline: '',
    brief: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [note, setNote] = useState('');

  const mailtoHref = useMemo(() => {
    const subject = `Project enquiry${form.type ? ` — ${form.type}` : ''}`;
    return `mailto:saiyamrajput71@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      buildMessage(form)
    )}`;
  }, [form]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const missing = {};
    if (!form.name.trim()) missing.name = true;
    if (!form.contact.trim()) missing.contact = true;
    if (!form.brief.trim()) missing.brief = true;

    if (Object.keys(missing).length > 0) {
      setErrors(missing);
      setNote('Please add your name, a contact, and a line about the project.');
      const firstKey = Object.keys(missing)[0];
      e.currentTarget?.form?.elements?.[firstKey]?.focus?.();
      return;
    }

    setSubmitting(true);
    setNote('Opening WhatsApp with your enquiry prefilled — just press send there.');
    window.open(`https://wa.me/919354429850?text=${encodeURIComponent(buildMessage(form))}`, '_blank', 'noopener');
    window.setTimeout(() => setSubmitting(false), 1200);
  };

  return (
    <section id="enquiry" className="section enquiry reveal">
      <p className="mono label">// start a project</p>
      <h2>Tell me what you&rsquo;re building</h2>
      <p>
        Enquiry &rarr; intro call &rarr; written proposal. The form opens a prefilled WhatsApp message to me
        &mdash; nothing is stored on this site. Prefer email?{' '}
        <a href="mailto:saiyamrajput71@gmail.com">saiyamrajput71@gmail.com</a>
      </p>

      <form id="enquiry-form" noValidate onSubmit={handleSubmit}>
        <label>
          Your name
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            className={errors.name ? 'field-error' : undefined}
          />
        </label>

        <label>
          Email or WhatsApp
          <input
            name="contact"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={form.contact}
            onChange={handleChange}
            className={errors.contact ? 'field-error' : undefined}
          />
        </label>

        <label>
          Project type
          <select name="type" value={form.type} onChange={handleChange}>
            {PROJECT_TYPES.map((pt) => (
              <option key={pt} value={pt}>
                {pt}
              </option>
            ))}
          </select>
        </label>

        <label>
          Budget range (optional)
          <div className="budget-input-group">
            <select name="currency" aria-label="Currency" value={form.currency} onChange={handleChange}>
              <option value="INR">₹ INR</option>
              <option value="USD">$ USD</option>
            </select>
            <input
              name="budget"
              placeholder={form.currency === 'USD' ? 'e.g. 500' : 'e.g. 25,000'}
              value={form.budget}
              onChange={handleChange}
            />
          </div>
        </label>

        <label>
          Timeline
          <input
            name="timeline"
            placeholder="e.g. launch in February"
            value={form.timeline}
            onChange={handleChange}
          />
        </label>

        <label className="wide">
          What are you building?
          <textarea
            name="brief"
            rows={4}
            required
            placeholder="The problem, who it is for, and what done looks like."
            value={form.brief}
            onChange={handleChange}
            className={errors.brief ? 'field-error' : undefined}
          />
        </label>

        <div className="form-actions wide">
          <button type="submit" className={`btn btn-solid${submitting ? ' sending' : ''}`} id="submit-btn">
            <span className="submit-label">{submitting ? 'Opening WhatsApp…' : 'Send via WhatsApp'}</span>{' '}
            <span className="submit-arrow" aria-hidden="true">
              &rarr;
            </span>
          </button>
          <a className="btn" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            Book an intro call ↗
          </a>
          <a id="mailto-fallback" className="btn" href={mailtoHref}>
            Send by email instead
          </a>
        </div>

        <p id="form-note" className="mono wide" role="status">
          {note}
        </p>
      </form>
    </section>
  );
}
