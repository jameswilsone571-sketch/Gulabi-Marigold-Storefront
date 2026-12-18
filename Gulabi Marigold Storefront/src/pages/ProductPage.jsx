import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronRight, Heart, Minus, Plus, ShoppingBag, X, ZoomIn } from 'lucide-react';
import { categoryName, formatPrice, getProductBySlug, getProductPrice, products } from '../data/products';
import { useProductStructuredData, useSEO } from '../lib/seo';
import { trackEvent } from '../lib/analytics';
import { useStore } from '../store/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ProductPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const navigate = useNavigate();
  const { addToCart, setCartOpen, toggleWishlist, wishlist, addRecentlyViewed } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColour, setSelectedColour] = useState(product?.colour || '');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [zoomOpen, setZoomOpen] = useState(false);

  useSEO(product ? `${product.name} | Gulabi Marigold` : 'Product not found | Gulabi Marigold', product ? product.description : 'Explore the Gulabi Marigold collection.');
  useProductStructuredData(product);

  useEffect(() => {
    setSelectedImage(0); setSelectedColour(product?.colour || ''); setSelectedSize(''); setQuantity(1); setActiveTab('description'); setZoomOpen(false);
    if (product) {
      addRecentlyViewed(product.id);
      trackEvent('view_item', { item_id: product.id, item_name: product.name, item_category: product.category, price: getProductPrice(product) });
    }
  }, [slug]);

  if (!product) {
    return <div className="container not-found"><span className="eyebrow">A little lost?</span><h1>We couldn't find that piece.</h1><p>The product may have moved, or the link may be incomplete.</p><Link to="/shop" className="button button-primary"><ArrowLeft size={17} />Back to Shop All</Link></div>;
  }

  const saved = wishlist.includes(product.id);
  const related = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 4);
  const relatedProducts = related.length >= 4 ? related : [...related, ...products.filter((item) => item.id !== product.id && !related.includes(item))].slice(0, 4);
  const price = getProductPrice(product);
  const activeImageIndex = Math.min(selectedImage, product.images.length - 1);
  const activeImage = product.images[activeImageIndex];
  const colourOptions = product.colourOptions?.length ? product.colourOptions : [product.colour];
  const variation = [selectedColour || product.colour, selectedSize].filter(Boolean).join(' · ');

  const buyNow = () => {
    addToCart(product, quantity, variation);
    setCartOpen(false);
    navigate('/checkout');
  };

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'details', label: 'Product Details' },
    { id: 'delivery', label: 'Delivery Information' },
    { id: 'returns', label: 'Returns Information' },
  ];

  return (
    <div className="product-page">
      <div className="container breadcrumbs"><Link to="/">Home</Link><ChevronRight size={13} /><Link to="/shop">Shop</Link><ChevronRight size={13} /><Link to={`/shop?category=${product.category}`}>{categoryName(product.category)}</Link><ChevronRight size={13} /><span>{product.name}</span></div>
      <section className="container product-detail">
        <div className="product-gallery">
          <div className="product-main-image">
            <button onClick={() => setZoomOpen(true)} aria-label="Zoom product image"><img src={activeImage} alt={`${product.name} — view ${activeImageIndex + 1}`} /><span className="zoom-hint"><ZoomIn size={17} />Click to zoom</span></button>
            {product.badge && <span className={`product-badge ${product.preOrder ? 'preorder-badge' : ''}`}>{product.badge}</span>}
          </div>
          {product.images.length > 1 && <div className="product-thumbnails">{product.images.map((image, index) => <button key={image} className={activeImageIndex === index ? 'active' : ''} onClick={() => setSelectedImage(index)} aria-label={`View product image ${index + 1}`}><img src={image} alt="" /></button>)}</div>}
          <p className="gallery-caption">Authentic supplied photography · colours may vary slightly by screen.</p>
        </div>
        <div className="product-detail-info">
          <span className="eyebrow">{categoryName(product.category)}</span>
          <h1>{product.name}</h1>
          <div className="detail-price-row"><span className="detail-price">{formatPrice(price)}</span>{product.badge && <span className={`product-badge ${product.preOrder ? 'preorder-badge' : ''}`}>{product.badge}</span>}</div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-option">
            <span className="option-label">Colour / pattern</span>
            {colourOptions.length > 1 ? <div className="option-chips">{colourOptions.map((option) => <button key={option} className={`option-chip ${selectedColour === option ? 'active' : ''}`} onClick={() => setSelectedColour(option)}>{option}</button>)}</div> : <div className="selected-option"><span className="option-swatch" />{product.colour}<Check size={15} /></div>}
            <small>{colourOptions.length > 1 ? 'Choose an available colourway.' : 'One colourway shown in the supplied photography.'}</small>
          </div>
          {product.sizeOptions?.length > 0 && <div className="detail-option"><span className="option-label">Size / set option</span><div className="option-chips">{product.sizeOptions.map((option) => <button key={option} className={`option-chip ${selectedSize === option ? 'active' : ''}`} onClick={() => setSelectedSize(option)}>{option}</button>)}</div></div>}
          {product.setVariation && <div className="detail-option"><span className="option-label">Set option</span><div className="selected-option">{product.setVariation}<Check size={15} /></div></div>}
          {product.preOrder && <div className="preorder-note detail-preorder"><strong>Pre-order available</strong><span>{product.preOrderMessage}</span></div>}
          <div className={`availability-indicator ${product.preOrder ? 'is-preorder' : ''}`}><span />{product.preOrder ? 'Pre-order status · availability to be confirmed' : 'Demo availability · stock details to be confirmed'}</div>
          <div className="purchase-controls">
            <div className="quantity-control"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity"><Minus size={16} /></button><span>{quantity}</span><button onClick={() => setQuantity((value) => value + 1)} aria-label="Increase quantity"><Plus size={16} /></button></div>
            <button className="button button-primary detail-add-button" onClick={() => addToCart(product, quantity, variation)}><ShoppingBag size={17} />{product.preOrder ? 'Pre-Order Now' : 'Add to Basket'}</button>
          </div>
          <button className="button button-secondary button-full buy-now-button" onClick={buyNow}>Buy Now <ArrowRight size={17} /></button>
          <button className={`wishlist-detail-button ${saved ? 'saved' : ''}`} onClick={() => toggleWishlist(product)}><Heart size={17} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Saved to your wishlist' : 'Add to your wishlist'}</button>
          <div className="detail-demo-note"><span>Demo storefront</span><p>Prices, stock, delivery and product specifications are editable. No real order will be placed.</p></div>
        </div>
      </section>

      <section className="container product-tabs-section">
        <div className="product-tabs" role="tablist">{tabs.map((tab) => <button key={tab.id} role="tab" aria-selected={activeTab === tab.id} className={activeTab === tab.id ? 'active' : ''} onClick={() => setActiveTab(tab.id)}>{tab.label}</button>)}</div>
        <div className="product-tab-content" role="tabpanel">
          {activeTab === 'description' && <div><h2>A little more about this piece</h2><p>{product.description}</p><p>This is editable product copy for the Gulabi Marigold storefront demo. Add the official description, care guidance and any product specifications here before launch.</p></div>}
          {activeTab === 'details' && <dl className="product-details-list"><div><dt>SKU</dt><dd>{product.sku} <span>(demo)</span></dd></div><div><dt>Collection</dt><dd>{categoryName(product.category)}</dd></div><div><dt>Colour / pattern</dt><dd>{product.colour} · {product.pattern}</dd></div>{product.setVariation && <div><dt>Set option</dt><dd>{product.setVariation}</dd></div>}<div><dt>Price</dt><dd>{formatPrice(price)} <span>(editable placeholder)</span></dd></div><div><dt>Availability</dt><dd>{product.preOrder ? 'Pre-order · estimated availability to be confirmed' : 'Stock details to be confirmed'}</dd></div></dl>}
          {activeTab === 'delivery' && <div><h2>Delivery, ready to configure</h2><p>Delivery methods, costs and estimated delivery information will be configured with a real shipping integration before launch.</p><p>This demo does not promise a delivery date or calculate a carrier rate.</p><Link to="/delivery" className="text-link">Read delivery information <ArrowRight size={15} /></Link></div>}
          {activeTab === 'returns' && <div><h2>Returns information</h2><p>Returns and refunds content is a placeholder for review before launch. No returns policy is claimed in this design preview.</p><Link to="/returns" className="text-link">Read returns information <ArrowRight size={15} /></Link></div>}
        </div>
      </section>

      <section className="section container related-section"><div className="section-heading split-heading"><div><span className="eyebrow">Keep exploring</span><h2>You May Also Like</h2></div><Link to={`/shop?category=${product.category}`} className="text-link">View the collection <ArrowRight size={15} /></Link></div><div className="product-grid home-product-grid">{relatedProducts.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>

      {zoomOpen && <div className="modal-overlay image-zoom-overlay" onClick={() => setZoomOpen(false)}><div className="image-zoom-modal" onClick={(event) => event.stopPropagation()}><button className="icon-button modal-close" onClick={() => setZoomOpen(false)} aria-label="Close image zoom"><X size={22} /></button><img src={activeImage} alt={`${product.name} enlarged`} /><p>{product.name} · {product.colour}</p></div></div>}
    </div>
  );
}
