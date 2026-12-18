import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, CreditCard, LockKeyhole, MapPin, Package, ShoppingBag } from 'lucide-react';
import { formatPrice, getProductPrice } from '../data/products';
import { deliveryOptions, shippingConfig } from '../data/site';
import { useSEO } from '../lib/seo';
import { trackEvent } from '../lib/analytics';
import { useStore } from '../store/StoreContext';

const initialForm = {
  firstName: '', lastName: '', email: '', phone: '', address1: '', address2: '', town: '', county: '', postcode: '', country: 'United Kingdom',
};

export default function CheckoutPage() {
  useSEO('Checkout | Gulabi Marigold', 'Review the Gulabi Marigold demo checkout experience. No real payment will be taken.');
  const { cartItems, cartCount, totals } = useStore();
  const [form, setForm] = useState(initialForm);
  const [delivery, setDelivery] = useState(deliveryOptions[0].id);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (cartItems.length) trackEvent('begin_checkout', { item_ids: cartItems.map((item) => item.product.id), value: totals.subtotal });
  }, []);

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  const selectedDelivery = deliveryOptions.find((option) => option.id === delivery);
  const deliveryPrice = selectedDelivery?.price;
  const total = totals.subtotal !== null && typeof deliveryPrice === 'number' ? totals.subtotal + deliveryPrice : null;

  const submit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!cartItems.length && !submitted) {
    return <div className="container empty-checkout"><span><ShoppingBag size={34} /></span><h1>Your checkout is waiting.</h1><p>Add a few lovely pieces to your basket before reviewing the demo checkout.</p><Link to="/shop" className="button button-primary">Explore the Collection <ArrowRight size={17} /></Link></div>;
  }

  if (submitted) {
    return <div className="container checkout-success"><span className="success-mark"><Check size={30} /></span><span className="eyebrow">Demo review complete</span><h1>Thank you for trying the checkout.</h1><p>This was a demonstration only. No payment was taken, no card details were collected, and no order or enquiry was sent.</p><div className="success-note"><LockKeyhole size={18} /><span>Connect WooCommerce, Stripe and a real shipping method during production development.</span></div><div className="success-actions"><Link to="/shop" className="button button-primary">Return to Shop <ArrowRight size={17} /></Link><button className="button button-outline" onClick={() => setSubmitted(false)}>Review Details Again</button></div></div>;
  }

  return (
    <div className="checkout-page container">
      <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/cart">Basket</Link><span>/</span><span>Checkout</span></div>
      <div className="page-title-row"><div><span className="eyebrow">Almost there</span><h1>Checkout</h1><p>Review your details and see how the complete shopping experience comes together.</p></div><span className="demo-pill">Demo checkout</span></div>
      <div className="demo-checkout-notice"><LockKeyhole size={18} /><p><strong>This is a design demonstration.</strong> Do not enter real card details. Payments, delivery rates and order submission will be connected in production.</p></div>
      <form className="checkout-layout" onSubmit={submit}>
        <div className="checkout-form-sections">
          <section className="checkout-form-section"><div className="checkout-section-heading"><span>01</span><div><h2>Customer details</h2><p>Who are we preparing this demo order for?</p></div></div><div className="form-grid two-columns"><label>First name<input required value={form.firstName} onChange={update('firstName')} autoComplete="given-name" placeholder="First name" /></label><label>Last name<input required value={form.lastName} onChange={update('lastName')} autoComplete="family-name" placeholder="Last name" /></label><label>Email address<input required type="email" value={form.email} onChange={update('email')} autoComplete="email" placeholder="you@example.com" /></label><label>Phone number<input required type="tel" value={form.phone} onChange={update('phone')} autoComplete="tel" placeholder="Phone number" /></label></div></section>
          <section className="checkout-form-section"><div className="checkout-section-heading"><span>02</span><div><h2>Delivery address</h2><p>Enter a UK delivery address for the demo.</p></div></div><div className="form-grid two-columns"><label className="full-width">Address line 1<input required value={form.address1} onChange={update('address1')} autoComplete="address-line1" placeholder="Address line 1" /></label><label className="full-width">Address line 2 <span>(optional)</span><input value={form.address2} onChange={update('address2')} autoComplete="address-line2" placeholder="Address line 2" /></label><label>Town / city<input required value={form.town} onChange={update('town')} autoComplete="address-level2" placeholder="Town or city" /></label><label>County <span>(optional)</span><input value={form.county} onChange={update('county')} autoComplete="address-level1" placeholder="County" /></label><label>Postcode<input required value={form.postcode} onChange={update('postcode')} autoComplete="postal-code" placeholder="Postcode" /></label><label>Country<select required value={form.country} onChange={update('country')} autoComplete="country-name"><option>United Kingdom</option><option>Other — contact us</option></select></label></div></section>
          <section className="checkout-form-section"><div className="checkout-section-heading"><span>03</span><div><h2>Delivery</h2><p>Shipping methods are ready to be configured.</p></div></div><div className="delivery-options">{deliveryOptions.map((option) => <label className={`delivery-option ${delivery === option.id ? 'selected' : ''}`} key={option.id}><input type="radio" name="delivery" value={option.id} checked={delivery === option.id} onChange={() => setDelivery(option.id)} /><span><strong>{option.name}</strong><small>{option.description}</small></span><b>{typeof option.price === 'number' ? formatPrice(option.price) : 'To be configured'}</b></label>)}</div><div className="shipping-estimate"><MapPin size={18} /><div><strong>Delivery postcode estimate</strong><p>{form.postcode ? `Shipping estimate for ${form.postcode}` : 'Add a delivery postcode above to preview the shipping estimate field.'}</p><span>Estimated delivery information and carrier rates will be added with the shipping integration. Free shipping threshold: {shippingConfig.freeShippingThreshold === null ? 'not configured' : formatPrice(shippingConfig.freeShippingThreshold)}.</span></div></div></section>
          <section className="checkout-form-section payment-section"><div className="checkout-section-heading"><span>04</span><div><h2>Payment</h2><p>Stripe-style presentation for the future WooCommerce integration.</p></div></div><div className="stripe-demo-card"><div className="payment-card-top"><CreditCard size={22} /><strong>Credit / debit card</strong><span>Stripe ready</span></div><div className="demo-card-fields"><label>Card number<input disabled placeholder="Card number · demo only" /></label><div className="form-grid two-columns"><label>Expiry date<input disabled placeholder="MM / YY · demo only" /></label><label>CVC<input disabled placeholder="CVC · demo only" /></label></div></div><p><LockKeyhole size={15} />Card fields are intentionally disabled. No card information is collected or stored in this demo.</p></div></section>
          <button type="submit" className="button button-primary button-full checkout-submit">Place Demo Order <ArrowRight size={17} /></button><p className="checkout-submit-note">By selecting this button, you are only reviewing the demo. No transaction will occur.</p>
        </div>
        <aside className="checkout-summary"><div className="checkout-summary-heading"><h2>Your order</h2><span>{cartCount} items</span></div><div className="checkout-summary-items">{cartItems.map((item) => <div className="checkout-summary-item" key={`${item.productId}-${item.variation}`}><img src={item.product.images[0]} alt={item.product.name} /><div><strong>{item.product.name}</strong><span>{item.variation} · Qty {item.quantity}</span>{item.product.preOrder && <small>Pre-order · availability to be confirmed</small>}</div><b>{typeof getProductPrice(item.product) === 'number' ? formatPrice(getProductPrice(item.product) * item.quantity) : '£XX.XX'}</b></div>)}</div><div className="checkout-summary-totals"><div className="summary-row"><span>Subtotal</span><strong>{totals.subtotal === null ? '£XX.XX' : formatPrice(totals.subtotal)}</strong></div><div className="summary-row muted"><span>Delivery · {selectedDelivery?.name}</span><span>{typeof deliveryPrice === 'number' ? formatPrice(deliveryPrice) : 'To be configured'}</span></div><div className="summary-row total-row"><span>Total</span><strong>{total === null ? '£XX.XX' : formatPrice(total)}</strong></div></div><div className="checkout-summary-note"><Package size={17} /><p>Prices and delivery costs are editable placeholders. A live total will appear when product prices and a shipping method are configured.</p></div><Link to="/cart" className="text-link"><ArrowLeft size={15} />Return to basket</Link></aside>
      </form>
    </div>
  );
}
