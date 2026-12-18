import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getProductById, getProductPrice } from '../data/products';
import { trackEvent } from '../lib/analytics';

const StoreContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage('gm-cart', []));
  const [wishlist, setWishlist] = useState(() => readStorage('gm-wishlist', []));
  const [recentlyViewed, setRecentlyViewed] = useState(() => readStorage('gm-recently-viewed', []));
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem('gm-cart', JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem('gm-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);
  useEffect(() => {
    localStorage.setItem('gm-recently-viewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const notify = useCallback((message) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = setTimeout(() => setToast(null), 3600);
  }, []);

  useEffect(() => () => toastTimer.current && clearTimeout(toastTimer.current), []);

  const addToCart = useCallback((product, quantity = 1, variation = product.colour) => {
    const qty = Math.max(1, Number(quantity) || 1);
    setCart((current) => {
      const existing = current.find((item) => item.productId === product.id && item.variation === variation);
      if (existing) {
        return current.map((item) => item === existing ? { ...item, quantity: item.quantity + qty } : item);
      }
      return [...current, { productId: product.id, quantity: qty, variation }];
    });
    trackEvent('add_to_cart', {
      item_id: product.id, item_name: product.name, item_category: product.category,
      quantity: qty, price: getProductPrice(product),
    });
    notify(product.preOrder ? 'Pre-order added to your basket.' : 'Added to your basket.');
    setCartOpen(true);
  }, [notify]);

  const updateQuantity = useCallback((productId, variation, quantity) => {
    const qty = Math.max(1, Number(quantity) || 1);
    setCart((current) => current.map((item) => item.productId === productId && item.variation === variation ? { ...item, quantity: qty } : item));
  }, []);

  const removeFromCart = useCallback((productId, variation) => {
    const product = getProductById(productId);
    setCart((current) => current.filter((item) => !(item.productId === productId && item.variation === variation)));
    if (product) trackEvent('remove_from_cart', { item_id: product.id, item_name: product.name });
    notify('Item removed from your basket.');
  }, [notify]);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((product) => {
    setWishlist((current) => {
      const exists = current.includes(product.id);
      notify(exists ? 'Removed from your wishlist.' : 'Saved to your wishlist.');
      return exists ? current.filter((id) => id !== product.id) : [...current, product.id];
    });
  }, [notify]);

  const addRecentlyViewed = useCallback((productId) => {
    setRecentlyViewed((current) => [productId, ...current.filter((id) => id !== productId)].slice(0, 8));
  }, []);

  const cartItems = useMemo(() => cart.map((item) => ({
    ...item,
    product: getProductById(item.productId),
  })).filter((item) => item.product), [cart]);

  const cartCount = useMemo(() => cartItems.reduce((sum, item) => sum + item.quantity, 0), [cartItems]);

  const totals = useMemo(() => {
    if (!cartItems.length) return { subtotal: 0, delivery: null, total: 0, priced: true };
    const priced = cartItems.every((item) => typeof getProductPrice(item.product) === 'number');
    const subtotal = priced ? cartItems.reduce((sum, item) => sum + getProductPrice(item.product) * item.quantity, 0) : null;
    // Delivery remains unconfigured until a real shipping method is supplied.
    return { subtotal, delivery: null, total: null, priced };
  }, [cartItems]);

  const value = {
    cart, cartItems, cartCount, totals, addToCart, updateQuantity, removeFromCart, clearCart,
    wishlist, toggleWishlist, recentlyViewed, addRecentlyViewed,
    cartOpen, setCartOpen, searchOpen, setSearchOpen, quickView, setQuickView,
    toast, notify,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used inside StoreProvider');
  return context;
}
