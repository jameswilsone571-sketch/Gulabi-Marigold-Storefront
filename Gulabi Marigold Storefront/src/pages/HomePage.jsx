import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Gift, Mail, MessageCircle, Palette, Send, Sparkles } from 'lucide-react';
import { categories, getProductBySlug, products } from '../data/products';
import { useSEO } from '../lib/seo';
import { trackEvent } from '../lib/analytics';
import { useStore } from '../store/StoreContext';
import ProductCard from '../components/ProductCard';

const giftCards = [
  { title: 'Gift-worthy bags', text: 'A little colour for someone special.', image: '/images/shoulder-pink-red-dot.webp', slug: 'pink-red-dot-shoulder-bag' },
  { title: 'Coordinated pouch sets', text: 'Beautifully matched pieces to share.', image: '/images/pouch-set-blue-check.webp', slug: 'blue-gingham-pouch-set' },
  { title: 'Decorative serving pieces', text: 'Thoughtful details for your table.', image: '/images/plate-lotus.webp', slug: 'lotus-decorative-plate' },
];

const galleryItems = [
  { slug: 'lime-lavender-dot-tote', label: 'A pop of lime' },
  { slug: 'blue-gingham-pouch-set', label: 'Everyday checks' },
  { slug: 'floral-serving-board-with-bowls', label: 'Table inspiration' },
  { slug: 'pink-burgundy-dot-shoulder-bag', label: 'Soft pink dots' },
  { slug: 'elephant-decorative-plate', label: 'Colourful storytelling' },
  { slug: 'purple-floral-weekender', label: 'Floral weekender' },
];

export default function HomePage() {
  useSEO('Gulabi Marigold | Colourful Bags, Pouches & Thoughtful Gifts', "Explore Gulabi Marigold's colourful collection of printed bags, makeup pouches, coordinated sets and decorative gifting pieces.");
  const { notify } = useStore();
  const [email, setEmail] = useState('');
  const [newsletterMessage, setNewsletterMessage] = useState('');
  const featured = products.filter((product) => product.featured).slice(0, 4);

  useEffect(() => {
    trackEvent('view_item_list', { item_list_name: 'Customer Favourites', item_ids: featured.map((product) => product.id) });
  }, []);

  const subscribe = (event) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setNewsletterMessage('Please enter a valid email address.');
      return;
    }
    setNewsletterMessage('Demo only — no email has been stored or sent.');
    notify('Demo subscription interaction complete. No mailing list service is connected.');
    setEmail('');
  };

  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow"><span />Newmarket, Suffolk · The colour edit</span>
          <h1>Everyday Pieces,<br /><em>Made to Brighten Your Day.</em></h1>
          <p className="hero-description">Discover a colourful collection of thoughtfully presented accessories, beautiful pouches and unique pieces for gifting and everyday living.</p>
          <div className="hero-actions">
            <Link to="/shop" className="button button-primary">Shop the Collection <ArrowRight size={18} /></Link>
            <a href="#collections" className="button button-secondary">Explore Our Collections</a>
          </div>
          <div className="hero-note"><Sparkles size={16} /><span>Independent pieces. Cheerful colour. Thoughtful gifting.</span></div>
        </div>
        <div className="hero-visual" aria-label="A selection of Gulabi Marigold products">
          <div className="hero-main-image"><img src="/images/tote-aqua-lemon.webp" alt="Aqua and yellow striped tote with lemon print" /></div>
          <div className="hero-secondary-image"><img src="/images/pouch-set-red-heart.webp" alt="Red and cream striped pouch set with heart motifs" /></div>
          <div className="hero-small-image"><img src="/images/tote-pink-lemon.webp" alt="Pink striped tote with golden lemon print" /></div>
          <div className="hero-stamp"><span>✳</span><p>Colourful<br />by nature</p></div>
          <span className="hero-caption">THE GULABI MARIGOLD EDIT · 01</span>
        </div>
      </section>

      <section className="section container" id="collections">
        <div className="section-heading split-heading">
          <div><span className="eyebrow">Find your favourite</span><h2>Explore Our Collections</h2></div>
          <p>A little something lovely for every day and every occasion.</p>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <Link to={`/shop?category=${category.id}`} className="category-card" key={category.id}>
              <div className="category-image"><img src={category.image} alt={category.name} loading="eager" /><span className="category-number">0{index + 1}</span></div>
              <div className="category-card-content"><div><h3>{category.name}</h3><p>{category.description}</p></div><span className="round-arrow"><ArrowUpRight size={19} /></span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <div className="section-heading split-heading">
            <div><span className="eyebrow">A curated edit</span><h2>Customer Favourites</h2></div>
            <p>Explore some of our standout pieces. <span className="editable-note">Featured selection is editable.</span></p>
          </div>
          <div className="product-grid home-product-grid">
            {featured.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
          <div className="section-center-action"><Link to="/shop" className="button button-outline">Shop All Pieces <ArrowRight size={17} /></Link></div>
        </div>
      </section>

      <section className="story-banner container">
        <div className="story-image"><img src="/images/tote-pink-leopard.webp" alt="Vivid pink botanical and leopard print tote" loading="eager" /><span className="image-tag">PRINTS WITH PERSONALITY</span></div>
        <div className="story-copy">
          <span className="eyebrow">The Gulabi Marigold feeling</span>
          <h2>A Little Colour<br /><em>Goes a Long Way.</em></h2>
          <p>From colourful everyday accessories to thoughtful gifting, discover pieces that bring personality, colour and a little joy to everyday moments.</p>
          <Link to="/about" className="text-link">Meet Gulabi Marigold <ArrowRight size={16} /></Link>
          <div className="story-flower" aria-hidden="true">✿</div>
        </div>
      </section>

      <section className="section container gift-section">
        <div className="section-heading centered-heading">
          <span className="eyebrow">A thoughtful little extra</span>
          <h2>Thoughtful Gifts, Beautifully Chosen.</h2>
          <p>Explore colourful accessories and coordinated pieces that make lovely gifts for the people who matter.</p>
        </div>
        <div className="gift-card-grid">
          {giftCards.map((card) => (
            <Link to={`/product/${card.slug}`} className="gift-card" key={card.title}>
              <div className="gift-card-image"><img src={card.image} alt={card.title} loading="eager" /></div>
              <div className="gift-card-copy"><h3>{card.title}</h3><p>{card.text}</p><span>Discover <ArrowUpRight size={16} /></span></div>
            </Link>
          ))}
        </div>
        <div className="section-center-action"><Link to="/shop?tag=gift" className="button button-outline">Explore Gift Collections <ArrowRight size={17} /></Link></div>
      </section>

      <section className="gifting-promo">
        <div className="container">
          <div className="gifting-promo-heading"><div><span className="eyebrow light">For celebrations & businesses</span><h2>Something Special<br /><em>for Every Occasion.</em></h2></div><p>Looking for thoughtful gifts for your wedding, business event or special celebration? We'd love to hear what you have in mind.</p></div>
          <div className="gifting-promo-grid">
            <article className="gifting-promo-card">
              <div className="gifting-promo-image"><img src="/images/pouch-set-red-heart.webp" alt="Coordinated gifting pouches for a wedding or celebration" loading="eager" /></div>
              <div className="gifting-promo-card-copy"><span className="eyebrow">Wedding & event gifting</span><h3>Beautiful gifting ideas for weddings, celebrations and special occasions.</h3><Link to="/gifting?type=wedding" className="button button-light">Enquire About Wedding Gifting <ArrowRight size={16} /></Link></div>
            </article>
            <article className="gifting-promo-card">
              <div className="gifting-promo-image"><img src="/images/serving-board-floral.webp" alt="Decorative serving pieces for corporate gifting" loading="eager" /></div>
              <div className="gifting-promo-card-copy"><span className="eyebrow">Corporate & business gifting</span><h3>Explore gifting options for corporate events, teams, clients and special business occasions.</h3><Link to="/gifting?type=corporate" className="button button-light">Enquire About Corporate Gifting <ArrowRight size={16} /></Link></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section container why-section">
        <div className="section-heading centered-heading"><span className="eyebrow">The Gulabi Marigold experience</span><h2>A Considered Way to Shop</h2><p>Beautiful pieces, easy enquiries and a little inspiration along the way.</p></div>
        <div className="feature-grid">
          <div className="feature-block"><span><Palette size={23} /></span><h3>Beautifully Presented Products</h3><p>Explore the collection through clear, authentic product photography.</p></div>
          <div className="feature-block"><span><Sparkles size={23} /></span><h3>Colourful Collections</h3><p>Discover prints, patterns and colours that bring a little personality.</p></div>
          <div className="feature-block"><span><Gift size={23} /></span><h3>Thoughtful Gifting</h3><p>Find coordinated pieces for birthdays, celebrations and special occasions.</p></div>
          <div className="feature-block"><span><MessageCircle size={23} /></span><h3>Personalised Enquiry Support</h3><p>Tell us what you have in mind for wedding or corporate gifting.</p></div>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="container">
          <div className="section-heading split-heading"><div><span className="eyebrow">A little inspiration</span><h2>A Little More Gulabi Marigold</h2></div><p>Explore our colourful world of accessories, prints and gifting inspiration.</p></div>
          <div className="inspiration-grid">
            {galleryItems.map((item, index) => {
              const product = getProductBySlug(item.slug);
              return <Link to={`/product/${item.slug}`} className={`inspiration-tile tile-${index + 1}`} key={item.slug}><img src={product.images[0]} alt={item.label} loading="eager" /><span>{item.label}<ArrowUpRight size={15} /></span></Link>;
            })}
          </div>
          <p className="gallery-note">Editorial gallery inspiration · social profile links can be added in the footer.</p>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="container newsletter-inner">
          <div><span className="newsletter-icon"><Mail size={23} /></span><span className="eyebrow">Stay a little closer</span><h2>A Little Something Lovely<br /><em>in Your Inbox</em></h2><p>Be the first to hear about new arrivals, beautiful collections and gifting inspiration.</p></div>
          <form className="newsletter-form" onSubmit={subscribe} noValidate><label htmlFor="newsletter-email">Email address</label><div className="newsletter-input-row"><input id="newsletter-email" type="email" value={email} onChange={(event) => { setEmail(event.target.value); setNewsletterMessage(''); }} placeholder="you@example.com" /><button className="button button-primary" type="submit">Join Our Mailing List <Send size={16} /></button></div>{newsletterMessage && <p className="form-message" role="status">{newsletterMessage}</p>}<small>Demo interaction only. No mailing list service is connected.</small></form>
        </div>
      </section>
    </>
  );
}
