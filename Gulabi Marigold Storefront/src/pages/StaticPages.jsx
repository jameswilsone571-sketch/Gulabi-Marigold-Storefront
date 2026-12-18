import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Gift, Heart, Mail, MessageCircle, Send, Sparkles, UserRound } from 'lucide-react';
import { products } from '../data/products';
import { site } from '../data/site';
import { useSEO } from '../lib/seo';
import { trackEvent } from '../lib/analytics';
import { useStore } from '../store/StoreContext';
import ProductCard from '../components/ProductCard';

export function AboutPage() {
  useSEO('About Gulabi Marigold | Colourful Accessories & Gifting', 'Discover Gulabi Marigold, a colourful collection of accessories, pouches and gifting pieces from Newmarket, Suffolk.');
  return <div className="about-page">
    <section className="container about-hero"><div className="about-hero-copy"><span className="eyebrow">A colourful little corner of Suffolk</span><h1>Discover<br /><em>Gulabi Marigold</em></h1><p>Welcome to Gulabi Marigold, a colourful collection of accessories, pouches and gifting pieces designed to bring a little personality to everyday moments.</p><p>From printed bags and coordinated pouches to decorative serving pieces, explore collections that make everyday shopping and thoughtful gifting a little more special.</p><div className="about-location"><span>✳</span>{site.location}</div><Link to="/shop" className="button button-primary">Explore the Collection <ArrowRight size={17} /></Link></div><div className="about-hero-images"><img className="about-image-main" src="/images/tote-pink-lemon.webp" alt="Pink lemon print bag from the Gulabi Marigold collection" /><img className="about-image-small" src="/images/pouch-set-botanical.webp" alt="Botanical print pouch set" /><span className="about-image-stamp">Colour.<br />Personality.<br />Gifting.</span></div></section>
    <section className="about-story-section"><div className="container about-story-inner"><div><span className="eyebrow">The collection</span><h2>Everyday Pieces with Personality.</h2></div><div><p>Gulabi Marigold brings together cheerful prints, coordinated sets and decorative pieces for the people who love a little colour.</p><p>This is an editable space for the business owner to share the Gulabi Marigold story, the inspiration behind the collection and the person behind the brand.</p></div></div></section>
    <section className="section container about-values"><div className="section-heading centered-heading"><span className="eyebrow">What brings us together</span><h2>A Little Something for Every Occasion</h2></div><div className="feature-grid"><div className="feature-block"><span><Sparkles size={23} /></span><h3>Colourful by nature</h3><p>Prints, patterns and colourways that make everyday pieces feel a little more special.</p></div><div className="feature-block"><span><Gift size={23} /></span><h3>Made for gifting</h3><p>Coordinated pieces and decorative finds for birthdays, celebrations and thoughtful gestures.</p></div><div className="feature-block"><span><Heart size={23} /></span><h3>Personal by design</h3><p>A boutique shopping experience with room for personal enquiries and special requests.</p></div></div></section>
    <section className="container about-cta"><div><span className="eyebrow">Find your favourite</span><h2>Ready to Add a Little Colour?</h2><p>Explore the collection or tell us about your next gifting occasion.</p></div><div><Link to="/shop" className="button button-primary">Shop All Pieces <ArrowRight size={16} /></Link><Link to="/gifting" className="button button-outline">Plan a Gift Enquiry</Link></div></section>
  </div>;
}

export function ContactPage() {
  useSEO('Contact Us | Gulabi Marigold', 'Contact Gulabi Marigold about colourful accessories, wedding gifting or corporate gifting.');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [success, setSuccess] = useState(false);
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = (event) => {
    event.preventDefault(); setSuccess(true); trackEvent('generate_lead', { form_type: 'contact', demo: true });
  };
  return <div className="contact-page container">
    <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>Contact Us</span></div>
    <section className="contact-hero"><span className="eyebrow">We'd love to hear from you</span><h1>Let's Start a Conversation.</h1><p>Have a question about a piece, or planning something special? Send a note using the form below.</p></section>
    <div className="contact-layout"><aside className="contact-aside"><div className="contact-card"><span><Mail size={22} /></span><h2>Email us</h2><p>For general enquiries and product questions:</p><a href={`mailto:${site.email}`}>{site.email}</a></div><div className="contact-card gifting-contact-card"><span><Gift size={22} /></span><h2>Gifting enquiries</h2><p>For weddings, events and corporate gifting, use our dedicated enquiry form.</p><Link to="/gifting" className="text-link">Wedding & Corporate Gifting <ArrowRight size={15} /></Link></div><div className="contact-demo-note"><MessageCircle size={18} /><p>This is a demo contact form. No message is emailed or stored when you submit it.</p></div></aside><section className="contact-form-section">{success ? <div className="enquiry-success"><span><Check size={27} /></span><h2>Your note is ready to send.</h2><p>Thanks for trying the contact form. This demo does not email or store messages.</p><button className="button button-outline" onClick={() => { setSuccess(false); setForm({ name: '', email: '', subject: '', message: '' }); }}>Write Another Demo Message</button></div> : <form className="contact-form" onSubmit={submit}><div className="contact-form-heading"><h2>Send a message</h2><p>Fields marked * are required.</p></div><div className="form-grid two-columns"><label>Your name *<input name="name" required value={form.name} onChange={update} placeholder="Your name" /></label><label>Email address *<input name="email" type="email" required value={form.email} onChange={update} placeholder="you@example.com" /></label><label className="full-width">Subject *<input name="subject" required value={form.subject} onChange={update} placeholder="How can we help?" /></label><label className="full-width">Message *<textarea name="message" required value={form.message} onChange={update} placeholder="Tell us a little about your enquiry…" rows={6} /></label></div><button className="button button-primary" type="submit">Send Message <Send size={16} /></button><small>Demo interaction only — no email service is connected.</small></form>}</section></div>
  </div>;
}

const infoContent = {
  faqs: { title: 'Frequently Asked Questions', eyebrow: 'A little help', intro: 'Answers for this design preview, with room for confirmed business information.', items: [
    ['Are prices and stock live in this demo?', 'No. Product prices are editable £XX.XX placeholders and stock details are to be confirmed. Add confirmed WooCommerce product data before launch.'],
    ['Can I enquire about wedding or corporate gifting?', 'Yes. Use the dedicated gifting page to explore the wedding and corporate enquiry forms. The forms demonstrate validation and a success state only.'],
    ['How will delivery be calculated?', 'Delivery methods, costs and estimated delivery information will be configured with a real shipping integration. This demo does not calculate carrier rates.'],
    ['Can I save my basket or wishlist?', 'Your basket and wishlist are saved in this browser for the demo. No server-side customer account is connected.'],
  ] },
  delivery: { title: 'Delivery Information', eyebrow: 'Customer information', intro: 'Delivery configuration for the Gulabi Marigold storefront.', items: [
    ['Shipping methods', 'Standard delivery and collection are shown as configurable demo options. Actual methods, costs and availability will be added before launch.'],
    ['Postcode estimates', 'The checkout includes a delivery postcode field so a future shipping integration can calculate estimates. No carrier rate is currently connected.'],
    ['Estimated delivery', 'No delivery dates or guarantees are promised in this demo. Confirmed estimated delivery information can be added with the shipping setup.'],
    ['Free shipping', 'A free shipping threshold is an optional future setting. It is not configured in this preview.'],
  ] },
  returns: { title: 'Returns & Refunds', eyebrow: 'Customer information', intro: 'Placeholder policy content for review before launch.', items: [
    ['Demo policy', 'This page is intentionally a placeholder. No returns or refunds promise is made in this design preview.'],
    ['Before launch', 'The business owner should review and add the official returns process, eligibility, timelines and contact instructions.'],
    ['Need a question answered?', 'Use the Contact Us page or email the supplied Gulabi Marigold contact address.'],
  ] },
  privacy: { title: 'Privacy Policy', eyebrow: 'Customer information', intro: 'Placeholder privacy information for this interactive demo.', items: [
    ['Demo data', 'This demo does not connect a server-side customer database, payment processor, analytics account or email service.'],
    ['Browser storage', 'Basket, wishlist and recently viewed preferences are stored locally in your browser so the demo interactions can be reviewed.'],
    ['Production review', 'A production privacy policy should be reviewed and updated to describe the actual WooCommerce, Stripe, shipping, analytics and form services in use.'],
  ] },
  terms: { title: 'Terms & Conditions', eyebrow: 'Customer information', intro: 'Placeholder terms content for review before launch.', items: [
    ['Design preview', 'This website is an interactive design demonstration, not a live retail store. No real orders are accepted.'],
    ['Product information', 'Prices, availability, specifications and policies are editable placeholders until confirmed by the business.'],
    ['Before launch', 'Review and publish official terms covering orders, pricing, delivery, returns and customer responsibilities.'],
  ] },
};

export function InfoPage({ type }) {
  const content = infoContent[type] || infoContent.faqs;
  const [open, setOpen] = useState(0);
  useSEO(`${content.title} | Gulabi Marigold`, `${content.intro} Gulabi Marigold customer information.`);
  return <div className="container info-page"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>{content.title}</span></div><section className="info-page-heading"><span className="eyebrow">{content.eyebrow}</span><h1>{content.title}</h1><p>{content.intro}</p><span className="demo-pill">Editable placeholder content</span></section><div className="info-accordion">{content.items.map(([title, text], index) => <div className={`info-accordion-item ${open === index ? 'open' : ''}`} key={title}><button onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}><span>{title}</span><ChevronDown size={18} /></button>{open === index && <p>{text}</p>}</div>)}</div><div className="info-page-footer"><p>Need a little help?</p><Link to="/contact" className="button button-outline">Contact Us <ArrowRight size={16} /></Link></div></div>;
}

export function WishlistPage() {
  useSEO('Your Wishlist | Gulabi Marigold', 'Review your saved Gulabi Marigold pieces.');
  const { wishlist } = useStore();
  const savedProducts = wishlist.map((id) => products.find((product) => product.id === id)).filter(Boolean);
  return <div className="container wishlist-page"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>Wishlist</span></div><div className="page-title-row"><div><span className="eyebrow">Saved for later</span><h1>Your Wishlist</h1><p>{savedProducts.length ? `${savedProducts.length} ${savedProducts.length === 1 ? 'piece' : 'pieces'} saved in this browser.` : 'Keep the pieces you love close at hand.'}</p></div>{savedProducts.length > 0 && <Link to="/shop" className="text-link">Continue Shopping <ArrowRight size={15} /></Link>}</div>{savedProducts.length ? <div className="product-grid home-product-grid">{savedProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-cart-page"><span><Heart size={34} strokeWidth={1.2} /></span><h2>Your wishlist is waiting.</h2><p>Tap the heart on any product to save it here for later.</p><Link to="/shop" className="button button-primary">Find Something Lovely <ArrowRight size={17} /></Link></div>}</div>;
}

export function AccountPage() {
  useSEO('Your Account | Gulabi Marigold', 'Gulabi Marigold customer account area preview.');
  const { notify } = useStore();
  const [email, setEmail] = useState('');
  const submit = (event) => { event.preventDefault(); notify('Demo only — no customer account service is connected.'); };
  return <div className="container account-page"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>Account</span></div><div className="account-card"><span className="account-icon"><UserRound size={28} /></span><span className="eyebrow">Customer account preview</span><h1>Your Gulabi Marigold Account</h1><p>WooCommerce customer accounts can be connected during production development. This demo does not create or authenticate an account.</p><form onSubmit={submit}><label>Email address<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label><button className="button button-primary" type="submit">Continue with Demo <ArrowRight size={16} /></button><small>Demo only — no account details are sent or stored.</small></form><Link to="/shop" className="text-link">Return to the collection <ArrowRight size={15} /></Link></div></div>;
}
