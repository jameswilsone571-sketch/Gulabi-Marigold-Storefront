import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, UserRound, X, ArrowUpRight, Mail } from 'lucide-react';
import { useStore } from '../store/StoreContext';
import { site } from '../data/site';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Shop All', to: '/shop' },
  { label: 'Bags', to: '/shop?category=bags' },
  { label: 'Pouches', to: '/shop?category=pouches' },
  { label: 'Home & Tableware', to: '/shop?category=home' },
  { label: 'Gift Collections', to: '/shop?tag=gift' },
  { label: 'Corporate & Wedding Gifting', to: '/gifting' },
  { label: 'About Us', to: '/about' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { cartCount, wishlist, setCartOpen, setSearchOpen } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location.pathname, location.search]);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isCurrent = (item) => {
    if (item.to === '/') return location.pathname === '/';
    if (item.to === '/shop') return (location.pathname === '/shop' || location.pathname === '/search') && !location.search;
    if (item.to === '/gifting') return location.pathname === '/gifting';
    return `${location.pathname}${location.search}` === item.to;
  };

  return (
    <>
      <div className="announcement-bar">
        <div className="container announcement-inner">
          <span>{site.announcement}</span>
          <span className="announcement-demo">Design preview</span>
        </div>
      </div>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand-lockup" aria-label="Gulabi Marigold home">
            <img src="/images/logo.webp" alt="Gulabi Marigold logo" className="header-logo" />
            <span className="brand-wordmark">Gulabi <em>Marigold</em></span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link key={item.label} to={item.to} className={isCurrent(item) ? 'nav-link active' : 'nav-link'}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button className="icon-button search-trigger" onClick={() => setSearchOpen(true)} aria-label="Search products" title="Search">
              <Search size={19} strokeWidth={1.7} />
            </button>
            <Link to="/account" className="icon-button account-link" aria-label="Account" title="Account">
              <UserRound size={19} strokeWidth={1.7} />
            </Link>
            <Link to="/wishlist" className="icon-button wishlist-link" aria-label={`Wishlist, ${wishlist.length} items`} title="Wishlist">
              <Heart size={19} strokeWidth={1.7} />
              {wishlist.length > 0 && <span className="action-count">{wishlist.length}</span>}
            </Link>
            <button className="icon-button bag-trigger" onClick={() => setCartOpen(true)} aria-label={`Shopping basket, ${cartCount} items`} title="Shopping basket">
              <ShoppingBag size={20} strokeWidth={1.7} />
              <span className="bag-count">{cartCount}</span>
            </button>
            <button className="icon-button mobile-menu-trigger" onClick={() => setMobileOpen(true)} aria-label="Open navigation" title="Menu">
              <Menu size={23} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMobileOpen(false)}>
          <aside className="mobile-menu" onClick={(event) => event.stopPropagation()} aria-label="Mobile navigation">
            <div className="mobile-menu-top">
              <Link to="/" className="brand-lockup" onClick={() => setMobileOpen(false)}>
                <img src="/images/logo.webp" alt="" className="header-logo" />
                <span className="brand-wordmark">Gulabi <em>Marigold</em></span>
              </Link>
              <button className="icon-button" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={22} /></button>
            </div>
            <nav className="mobile-nav-links">
              {navItems.map((item, index) => (
                <Link key={item.label} to={item.to} className={isCurrent(item) ? 'active' : ''}>
                  <span>{String(index + 1).padStart(2, '0')}</span>{item.label}<ArrowUpRight size={16} />
                </Link>
              ))}
            </nav>
            <div className="mobile-menu-utility">
              <Link to="/wishlist"><Heart size={16} />Wishlist <span>{wishlist.length}</span></Link>
              <Link to="/account"><UserRound size={16} />Account</Link>
            </div>
            <div className="mobile-menu-bottom">
              <p>A little colour for everyday living and thoughtful gifting.</p>
              <a href={`mailto:${site.email}`}><Mail size={16} />{site.email}</a>
              <span className="demo-pill">Interactive design preview</span>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
