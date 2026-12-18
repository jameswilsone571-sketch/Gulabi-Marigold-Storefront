import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { categoryName, formatPrice, getProductPrice } from '../data/products';
import { useSEO } from '../lib/seo';
import { trackEvent } from '../lib/analytics';
import { useStore } from '../store/StoreContext';

export default function CartPage() {
  useSEO('Your Basket | Gulabi Marigold', 'Review your Gulabi Marigold basket and continue to the demo checkout.');
  const { cartItems, cartCount, updateQuantity, removeFromCart, clearCart, totals } = useStore();
  useEffect(() => { if (cartItems.length) trackEvent('view_cart', { item_ids: cartItems.map((item) => item.product.id) }); }, []);

  return (
    <div className="cart-page container">
      <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>Shopping basket</span></div>
      <div className="page-title-row"><div><span className="eyebrow">Your selection</span><h1>Your Basket</h1><p>{cartCount ? `${cartCount} ${cartCount === 1 ? 'item' : 'items'} ready for a closer look.` : 'A little space for something colourful.'}</p></div>{cartItems.length > 0 && <button className="text-link" onClick={clearCart}>Clear basket</button>}</div>
      {!cartItems.length ? <div className="empty-cart-page"><span><ShoppingBag size={36} strokeWidth={1.2} /></span><h2>Your basket is empty.</h2><p>Explore colourful bags, pouches and decorative pieces for your next gift.</p><Link to="/shop" className="button button-primary">Explore the Collection <ArrowRight size={17} /></Link></div> : <div className="cart-page-layout">
        <div className="cart-page-items">
          <div className="cart-table-heading"><span>Product</span><span>Quantity</span><span>Total</span></div>
          {cartItems.map((item) => {
            const price = getProductPrice(item.product);
            return <article className="cart-page-line" key={`${item.productId}-${item.variation}`}>
              <Link to={`/product/${item.product.slug}`} className="cart-page-image"><img src={item.product.images[0]} alt={item.product.name} /></Link>
              <div className="cart-page-product-info"><span className="product-category">{categoryName(item.product.category)}</span><Link to={`/product/${item.product.slug}`}>{item.product.name}</Link><p>{item.variation}</p>{item.product.preOrder && <span className="line-preorder">Pre-order · availability to be confirmed</span>}<button className="remove-line" onClick={() => removeFromCart(item.productId, item.variation)}><Trash2 size={14} />Remove</button></div>
              <div className="cart-page-quantity"><div className="quantity-control"><button onClick={() => updateQuantity(item.productId, item.variation, item.quantity - 1)} disabled={item.quantity <= 1} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.productId, item.variation, item.quantity + 1)} aria-label="Increase quantity">+</button></div><small>{formatPrice(price)} each</small></div>
              <strong className="cart-page-line-total">{typeof price === 'number' ? formatPrice(price * item.quantity) : '£XX.XX'}</strong>
            </article>;
          })}
          <Link to="/shop" className="text-link continue-shopping"><ArrowLeft size={16} />Continue Shopping</Link>
        </div>
        <aside className="order-summary-card"><span className="eyebrow">Order summary</span><h2>A little something lovely</h2><div className="summary-row"><span>Subtotal ({cartCount} items)</span><strong>{totals.subtotal === null ? '£XX.XX' : formatPrice(totals.subtotal)}</strong></div><div className="summary-row muted"><span>Delivery</span><span>Calculated at checkout</span></div>{totals.subtotal !== null && <div className="summary-row total-row"><span>Total</span><strong>Calculated at checkout</strong></div>}{!totals.priced && <p className="summary-note">Product prices are placeholders. Add confirmed prices to calculate a live subtotal.</p>}<div className="summary-demo-note">This is a design preview. No payment or shipping rate will be charged.</div><Link to="/checkout" className="button button-primary button-full">Proceed to Checkout <ArrowRight size={17} /></Link><p className="summary-help">Need help? <Link to="/contact">Contact us</Link></p></aside>
      </div>}
    </div>
  );
}
