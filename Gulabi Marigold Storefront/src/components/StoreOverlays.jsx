import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Heart, Minus, Plus, Search, ShoppingBag, Trash2, X } from 'lucide-react';
import { categoryName, formatPrice, getProductPrice, products } from '../data/products';
import { useStore } from '../store/StoreContext';

export function CartDrawer() {
  const { cartOpen, setCartOpen, cartItems, cartCount, updateQuantity, removeFromCart, totals } = useStore();
  if (!cartOpen) return null;
  return (
    <div className="drawer-overlay" onClick={() => setCartOpen(false)}>
      <aside className="cart-drawer" onClick={(event) => event.stopPropagation()} aria-label="Shopping basket">
        <div className="drawer-header">
          <div><span className="eyebrow">Your selection</span><h2>Shopping basket <span>({cartCount})</span></h2></div>
          <button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close basket"><X size={22} /></button>
        </div>
        {cartItems.length === 0 ? (
          <div className="empty-basket">
            <span className="empty-icon"><ShoppingBag size={30} strokeWidth={1.3} /></span>
            <h3>Your basket is waiting for something lovely.</h3>
            <p>Explore colourful bags, pouches and gifting pieces.</p>
            <Link to="/shop" className="button button-primary" onClick={() => setCartOpen(false)}>Explore the collection <ArrowRight size={17} /></Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer-items">
              {cartItems.map((item) => (
                <div className="cart-line" key={`${item.productId}-${item.variation}`}>
                  <Link to={`/product/${item.product.slug}`} onClick={() => setCartOpen(false)} className="cart-line-image"><img src={item.product.images[0]} alt={item.product.name} /></Link>
                  <div className="cart-line-info">
                    <div className="cart-line-top"><Link to={`/product/${item.product.slug}`} onClick={() => setCartOpen(false)}>{item.product.name}</Link><button onClick={() => removeFromCart(item.productId, item.variation)} aria-label={`Remove ${item.product.name}`}><Trash2 size={16} /></button></div>
                    <p>{item.variation}</p>
                    {item.product.preOrder && <span className="line-preorder">Pre-order · availability to be confirmed</span>}
                    <div className="cart-line-bottom">
                      <div className="quantity-control small">
                        <button onClick={() => updateQuantity(item.productId, item.variation, item.quantity - 1)} disabled={item.quantity <= 1} aria-label="Decrease quantity"><Minus size={13} /></button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.productId, item.variation, item.quantity + 1)} aria-label="Increase quantity"><Plus size={13} /></button>
                      </div>
                      <span className="line-price">{formatPrice(getProductPrice(item.product))}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-drawer-summary">
              <div className="summary-row"><span>Subtotal</span><strong>{totals.subtotal === null ? '£XX.XX' : formatPrice(totals.subtotal)}</strong></div>
              <div className="summary-row muted"><span>Delivery</span><span>Calculated at checkout</span></div>
              {!totals.priced && <p className="summary-note">Add confirmed product prices to calculate a live total.</p>}
              <Link to="/checkout" className="button button-primary button-full" onClick={() => setCartOpen(false)}>Proceed to Checkout <ArrowRight size={17} /></Link>
              <Link to="/cart" className="text-link centered" onClick={() => setCartOpen(false)}>View full basket</Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, setQuickView } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  useEffect(() => { if (searchOpen) setQuery(''); }, [searchOpen]);
  const suggestions = useMemo(() => {
    if (!query.trim()) return products.filter((product) => product.featured).slice(0, 4);
    const term = query.toLowerCase().trim();
    return products.filter((product) => [product.name, product.category, categoryName(product.category), product.colour, product.pattern].join(' ').toLowerCase().includes(term)).slice(0, 5);
  }, [query]);
  if (!searchOpen) return null;

  const submit = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    setSearchOpen(false);
    navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
  };
  const goToSearch = (term) => {
    setSearchOpen(false);
    navigate(term ? `/shop?search=${encodeURIComponent(term)}` : '/shop');
  };

  return (
    <div className="search-overlay" onClick={() => setSearchOpen(false)}>
      <div className="search-panel" onClick={(event) => event.stopPropagation()}>
        <div className="search-panel-top"><span className="eyebrow">Find your next favourite</span><button className="icon-button" onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={22} /></button></div>
        <form className="search-form" onSubmit={submit}>
          <Search size={23} strokeWidth={1.5} />
          <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search bags, pouches, prints…" aria-label="Search products" />
          <button type="submit" className="button button-primary">Search</button>
        </form>
        <div className="search-suggestions">
          <div className="search-suggestion-heading"><h3>{query ? 'Matching pieces' : 'A few favourites'}</h3><span>{suggestions.length} {suggestions.length === 1 ? 'piece' : 'pieces'}</span></div>
          {suggestions.length ? suggestions.map((product) => (
            <div className="search-suggestion" key={product.id}>
              <Link to={`/product/${product.slug}`} onClick={() => setSearchOpen(false)}><img src={product.images[0]} alt="" /><span><strong>{product.name}</strong><small>{categoryName(product.category)} · {formatPrice(getProductPrice(product))}</small></span></Link>
              <button onClick={() => { setSearchOpen(false); setQuickView(product); }} aria-label={`Quick view ${product.name}`}><ArrowRight size={17} /></button>
            </div>
          )) : <div className="no-search-results"><h3>No matches just yet.</h3><p>Try a colour, pattern or collection name.</p><button className="text-link" onClick={() => goToSearch('')}>Browse all pieces</button></div>}
        </div>
        <div className="popular-searches"><span>Popular:</span><button onClick={() => goToSearch('pink')}>Pink</button><button onClick={() => goToSearch('pouch')}>Pouches</button><button onClick={() => goToSearch('botanical')}>Botanical</button><button onClick={() => goToSearch('gift')}>Gifting</button></div>
      </div>
    </div>
  );
}

export function QuickViewModal() {
  const { quickView, setQuickView, addToCart, toggleWishlist, wishlist } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedColour, setSelectedColour] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  useEffect(() => {
    setQuantity(1);
    setSelectedColour(quickView?.colour || '');
    setSelectedSize('');
  }, [quickView?.id]);
  if (!quickView) return null;
  const product = quickView;
  const saved = wishlist.includes(product.id);
  const colourOptions = product.colourOptions?.length ? product.colourOptions : [product.colour];
  const variation = [selectedColour || product.colour, selectedSize].filter(Boolean).join(' · ');
  return (
    <div className="modal-overlay" onClick={() => setQuickView(null)}>
      <div className="quick-view-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={`Quick view ${product.name}`}>
        <button className="modal-close icon-button" onClick={() => setQuickView(null)} aria-label="Close quick view"><X size={22} /></button>
        <div className="quick-view-image"><img src={product.images[0]} alt={`${product.name} — ${product.colour}`} /><span className="quick-view-image-label">Supplied product photography</span></div>
        <div className="quick-view-content">
          <span className="eyebrow">{categoryName(product.category)}</span>
          <h2>{product.name}</h2>
          <div className="quick-view-price">{formatPrice(getProductPrice(product))}{product.badge && <span className={`product-badge ${product.preOrder ? 'preorder-badge' : ''}`}>{product.badge}</span>}</div>
          <p>{product.description}</p>
          <div className="quick-option"><span>Colour / pattern</span>{colourOptions.length > 1 ? <div className="option-chips">{colourOptions.map((option) => <button key={option} className={`option-chip ${selectedColour === option ? 'active' : ''}`} onClick={() => setSelectedColour(option)}>{option}</button>)}</div> : <strong>{product.colour}</strong>}</div>
          {product.sizeOptions?.length > 0 && <div className="quick-option"><span>Size / set option</span><div className="option-chips">{product.sizeOptions.map((option) => <button key={option} className={`option-chip ${selectedSize === option ? 'active' : ''}`} onClick={() => setSelectedSize(option)}>{option}</button>)}</div></div>}
          {product.preOrder && <div className="preorder-note"><span>Pre-order</span>{product.preOrderMessage}</div>}
          <div className="quick-view-actions">
            <div className="quantity-control"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity"><Minus size={15} /></button><span>{quantity}</span><button onClick={() => setQuantity((value) => value + 1)} aria-label="Increase quantity"><Plus size={15} /></button></div>
            <button className="button button-primary" onClick={() => { setQuickView(null); addToCart(product, quantity, variation); }}><ShoppingBag size={17} />{product.preOrder ? 'Pre-Order Now' : 'Add to Basket'}</button>
            <button className={`icon-button quick-wishlist ${saved ? 'saved' : ''}`} onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist"><Heart size={19} fill={saved ? 'currentColor' : 'none'} /></button>
          </div>
          <Link to={`/product/${product.slug}`} className="text-link" onClick={() => setQuickView(null)}>View full product details <ArrowRight size={15} /></Link>
          <p className="demo-fine-print">Demo catalogue · confirmed price, stock and product details can be added in WooCommerce.</p>
        </div>
      </div>
    </div>
  );
}

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return <div className="toast" role="status"><span><Check size={15} /></span>{toast}</div>;
}

export function OverlayKeyboardAndScroll() {
  const { cartOpen, setCartOpen, searchOpen, setSearchOpen, quickView, setQuickView } = useStore();
  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setCartOpen(false); setSearchOpen(false); setQuickView(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setCartOpen, setSearchOpen, setQuickView]);
  useEffect(() => {
    if (cartOpen || searchOpen || quickView) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen, searchOpen, quickView]);
  return null;
}
