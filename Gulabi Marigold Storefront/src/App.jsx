import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import { CartDrawer, OverlayKeyboardAndScroll, QuickViewModal, SearchOverlay, Toast } from './components/StoreOverlays';
import { StoreProvider } from './store/StoreContext';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import GiftingPage from './pages/GiftingPage';
import { AccountPage, AboutPage, ContactPage, InfoPage, WishlistPage } from './pages/StaticPages';
import { useSEO } from './lib/seo';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [pathname]);
  return null;
}

function NotFoundPage() {
  useSEO('Page Not Found | Gulabi Marigold', 'The requested Gulabi Marigold page could not be found.');
  return <div className="container not-found"><span className="eyebrow">404 · A little lost?</span><h1>This page has wandered off.</h1><p>Let's take you back to the colourful collection.</p><Link to="/" className="button button-primary"><ArrowLeft size={17} />Back to Home</Link></div>;
}

export default function App() {
  return (
    <StoreProvider>
      <ScrollToTop />
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/search" element={<ShopPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/gifting" element={<GiftingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faqs" element={<InfoPage type="faqs" />} />
          <Route path="/delivery" element={<InfoPage type="delivery" />} />
          <Route path="/returns" element={<InfoPage type="returns" />} />
          <Route path="/privacy" element={<InfoPage type="privacy" />} />
          <Route path="/terms" element={<InfoPage type="terms" />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <QuickViewModal />
      <Toast />
      <OverlayKeyboardAndScroll />
    </StoreProvider>
  );
}
