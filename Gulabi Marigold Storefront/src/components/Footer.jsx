import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Hash } from 'lucide-react';
import { site } from '../data/site';
import { useStore } from '../store/StoreContext';

const shopLinks = [
  ['Shop All', '/shop'], ['Bags & Totes', '/shop?category=bags'],
  ['Makeup & Travel Pouches', '/shop?category=pouches'], ['Matching Sets', '/shop?category=sets'],
  ['Home & Tableware', '/shop?category=home'], ['Gift Collections', '/shop?tag=gift'],
];
const customerLinks = [
  ['Contact Us', '/contact'], ['FAQs', '/faqs'], ['Delivery Information', '/delivery'],
  ['Returns & Refunds', '/returns'], ['Privacy Policy', '/privacy'], ['Terms & Conditions', '/terms'],
];
const aboutLinks = [
  ['About Gulabi Marigold', '/about'], ['Corporate Gifting', '/gifting?type=corporate'],
  ['Wedding Gifting', '/gifting?type=wedding'],
];

export default function Footer() {
  const { notify } = useStore();
  const socialPlaceholder = (network) => notify(`${network} link is an editable placeholder. Add your social profile before launch.`);

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Link to="/" className="footer-logo-link"><img src="/images/logo.webp" alt="Gulabi Marigold" /></Link>
          <p>Colourful accessories, thoughtful gifting<br />and little pieces for everyday living.</p>
          <span className="footer-location">{site.location}</span>
        </div>
        <div className="footer-column">
          <h3>Shop</h3>
          {shopLinks.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
        </div>
        <div className="footer-column">
          <h3>Customer information</h3>
          {customerLinks.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
        </div>
        <div className="footer-column">
          <h3>About</h3>
          {aboutLinks.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
          <h3 className="footer-contact-heading">Contact</h3>
          <a className="footer-email" href={`mailto:${site.email}`}><Mail size={15} />{site.email}</a>
          <div className="social-links" aria-label="Social media placeholders">
            <a href="#" onClick={(event) => { event.preventDefault(); socialPlaceholder('Instagram'); }} aria-label="Instagram link placeholder"><Instagram size={17} /></a>
            <a href="#" onClick={(event) => { event.preventDefault(); socialPlaceholder('Facebook'); }} aria-label="Facebook link placeholder"><Facebook size={17} /></a>
            <a href="#" onClick={(event) => { event.preventDefault(); socialPlaceholder('Pinterest'); }} aria-label="Pinterest link placeholder"><Hash size={17} /></a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Gulabi Marigold. All rights reserved.</span>
        <span>Interactive design preview · no live payments, shipping or analytics connected</span>
      </div>
    </footer>
  );
}
