import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BriefcaseBusiness, Check, Gift, Heart, Mail, Send } from 'lucide-react';
import { site } from '../data/site';
import { useSEO } from '../lib/seo';
import { trackEvent } from '../lib/analytics';

const weddingInitial = { fullName: '', email: '', phone: '', eventDate: '', eventType: 'Wedding', guestQuantity: '', productsOfInterest: '', colourPreferences: '', budgetRange: 'To be discussed', additionalRequirements: '' };
const corporateInitial = { companyName: '', contactPerson: '', email: '', phone: '', eventType: '', quantity: '', preferredCategory: 'Bags & Totes', personalisationRequirements: '', budgetRange: 'To be discussed', additionalNotes: '' };

function Field({ label, name, value, onChange, type = 'text', required = false, placeholder = '', options, full = false }) {
  return <label className={full ? 'full-width' : ''}>{label}{required ? ' *' : ''}{options ? <select name={name} value={value} onChange={onChange} required={required}>{options.map((option) => <option key={option}>{option}</option>)}</select> : full ? <textarea name={name} value={value} onChange={onChange} required={required} placeholder={placeholder} rows={4} /> : <input type={type} name={name} value={value} onChange={onChange} required={required} placeholder={placeholder} min={type === 'number' ? 1 : undefined} />}</label>;
}

function EnquiryForm({ type }) {
  const isWedding = type === 'wedding';
  const [form, setForm] = useState(isWedding ? weddingInitial : corporateInitial);
  const [success, setSuccess] = useState(false);
  useEffect(() => { setForm(isWedding ? weddingInitial : corporateInitial); setSuccess(false); }, [type]);
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    setSuccess(true);
    trackEvent('generate_lead', { form_type: type, demo: true });
  };
  if (success) return <div className="enquiry-success"><span><Check size={27} /></span><h2>Your {isWedding ? 'wedding' : 'corporate'} enquiry is ready to send.</h2><p>Thank you for sharing the details. This is a demo success state only — no enquiry has been emailed or stored.</p><div className="enquiry-success-note"><Mail size={17} />Connect a real form or email service before launch.</div><button className="button button-outline" onClick={() => { setSuccess(false); setForm(isWedding ? weddingInitial : corporateInitial); }}>Send Another Demo Enquiry</button></div>;

  return <form className="enquiry-form" onSubmit={submit}>
    <div className="enquiry-form-heading"><span className="eyebrow">{isWedding ? 'Wedding & event gifting' : 'Corporate & business gifting'}</span><h2>Tell us what you have in mind.</h2><p>Fields marked * are required for this demo form.</p></div>
    <div className="form-grid two-columns">
      {isWedding ? <>
        <Field label="Full name" name="fullName" value={form.fullName} onChange={update} required placeholder="Your full name" />
        <Field label="Email address" name="email" value={form.email} onChange={update} type="email" required placeholder="you@example.com" />
        <Field label="Phone" name="phone" value={form.phone} onChange={update} type="tel" required placeholder="Phone number" />
        <Field label="Event date" name="eventDate" value={form.eventDate} onChange={update} type="date" />
        <Field label="Event type" name="eventType" value={form.eventType} onChange={update} options={['Wedding', 'Birthday', 'Anniversary', 'Other celebration']} />
        <Field label="Estimated guest quantity" name="guestQuantity" value={form.guestQuantity} onChange={update} type="number" placeholder="Approximate number" />
        <Field label="Products of interest" name="productsOfInterest" value={form.productsOfInterest} onChange={update} placeholder="Bags, pouches, serving pieces…" full />
        <Field label="Colour preferences" name="colourPreferences" value={form.colourPreferences} onChange={update} placeholder="Any colours or prints you love" full />
        <Field label="Budget range" name="budgetRange" value={form.budgetRange} onChange={update} options={['To be discussed', 'Under £500', '£500–£1,000', '£1,000+']} />
        <Field label="Additional requirements" name="additionalRequirements" value={form.additionalRequirements} onChange={update} placeholder="Tell us a little more…" full />
      </> : <>
        <Field label="Company name" name="companyName" value={form.companyName} onChange={update} required placeholder="Company name" />
        <Field label="Contact person" name="contactPerson" value={form.contactPerson} onChange={update} required placeholder="Your name" />
        <Field label="Email address" name="email" value={form.email} onChange={update} type="email" required placeholder="you@company.com" />
        <Field label="Phone" name="phone" value={form.phone} onChange={update} type="tel" required placeholder="Phone number" />
        <Field label="Type of event or occasion" name="eventType" value={form.eventType} onChange={update} required placeholder="e.g. client event, team gift" />
        <Field label="Estimated quantity" name="quantity" value={form.quantity} onChange={update} type="number" placeholder="Approximate quantity" />
        <Field label="Preferred product category" name="preferredCategory" value={form.preferredCategory} onChange={update} options={['Bags & Totes', 'Makeup & Travel Pouches', 'Matching Sets', 'Home & Tableware', 'A mixed selection']} />
        <Field label="Budget range" name="budgetRange" value={form.budgetRange} onChange={update} options={['To be discussed', 'Under £500', '£500–£1,000', '£1,000+']} />
        <Field label="Branding or personalisation requirements" name="personalisationRequirements" value={form.personalisationRequirements} onChange={update} placeholder="Logos, labels, colours or other requirements" full />
        <Field label="Additional notes" name="additionalNotes" value={form.additionalNotes} onChange={update} placeholder="Tell us about your plans…" full />
      </>}
    </div>
    <div className="enquiry-form-footer"><p>Demo form only. Submitting will show a success state, not send an email.</p><button type="submit" className="button button-primary">{isWedding ? 'Send Wedding Enquiry' : 'Send Corporate Enquiry'} <Send size={16} /></button></div>
  </form>;
}

export default function GiftingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const type = searchParams.get('type') === 'corporate' ? 'corporate' : 'wedding';
  useSEO('Wedding & Corporate Gifting | Gulabi Marigold', 'Enquire about thoughtful wedding, event and corporate gifting from Gulabi Marigold.');
  const selectType = (nextType) => setSearchParams(nextType === 'wedding' ? { type: 'wedding' } : { type: 'corporate' });

  return <div className="gifting-page">
    <section className="gifting-hero container"><div className="gifting-hero-copy"><span className="eyebrow">Gifts with a little meaning</span><h1>Beautiful Gifting for<br /><em>Meaningful Moments.</em></h1><p>Whether you're planning a wedding, organising a special celebration or looking for thoughtful corporate gifts, tell us a little about what you need.</p><a href="#enquiry" className="button button-primary">Start an Enquiry <ArrowRight size={17} /></a></div><div className="gifting-hero-images"><img src="/images/pouch-set-red-heart.webp" alt="Coordinated gifting pouches" /><img src="/images/serving-board-blue.webp" alt="Decorative gifting serving board" /><span><Gift size={22} />Made for moments<br />that matter</span></div></section>
    <section className="container gifting-paths" id="enquiry"><div className="section-heading centered-heading"><span className="eyebrow">Choose your enquiry path</span><h2>How Can We Help?</h2><p>A few details now will help us understand your gifting plans.</p></div><div className="enquiry-tabs"><button className={type === 'wedding' ? 'active' : ''} onClick={() => selectType('wedding')}><Heart size={19} /><span><strong>Wedding & Event Gifting</strong><small>Weddings, celebrations and special occasions</small></span><ArrowRight size={18} /></button><button className={type === 'corporate' ? 'active' : ''} onClick={() => selectType('corporate')}><BriefcaseBusiness size={19} /><span><strong>Corporate & Business Gifting</strong><small>Teams, clients and business events</small></span><ArrowRight size={18} /></button></div><EnquiryForm key={type} type={type} /></section>
    <section className="container gifting-contact-note"><div><Mail size={21} /><span><strong>Prefer to start with an email?</strong><p>Write to <a href={`mailto:${site.email}`}>{site.email}</a> with a little about your occasion.</p></span></div><Link to="/contact" className="text-link">Visit Contact Us <ArrowRight size={15} /></Link></section>
  </div>;
}
