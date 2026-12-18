import { useEffect } from 'react';
import { trackEvent } from './analytics';

export function useSEO(title, description) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) meta.setAttribute('content', description);
    trackEvent('page_view', { page_title: title, page_path: window.location.pathname });
  }, [title, description]);
}

export function useProductStructuredData(product) {
  useEffect(() => {
    const old = document.getElementById('product-structured-data');
    if (old) old.remove();
    if (!product) return;
    const price = product.salePrice ?? product.regularPrice;
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.images.map((image) => `${window.location.origin}${image}`),
      brand: { '@type': 'Brand', name: 'Gulabi Marigold' },
      sku: product.sku,
      ...(typeof price === 'number' ? {
        offers: { '@type': 'Offer', priceCurrency: 'GBP', price, availability: product.preOrder ? 'https://schema.org/PreOrder' : 'https://schema.org/InStock' },
      } : {}),
    };
    const script = document.createElement('script');
    script.id = 'product-structured-data';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
    return () => script.remove();
  }, [product]);
}
