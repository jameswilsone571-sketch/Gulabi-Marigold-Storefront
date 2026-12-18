// GA4-ready event bridge. No tracking ID is inserted in this demo.
// Once GA4 is connected, window.gtag can consume these events or the custom
// 'gulabi:analytics' event can be used to send them to a tag manager.
export function trackEvent(event, payload = {}) {
  if (typeof window === 'undefined') return;
  const detail = { event, payload, timestamp: new Date().toISOString() };
  window.dispatchEvent(new CustomEvent('gulabi:analytics', { detail }));
  if (typeof window.gtag === 'function') window.gtag('event', event, payload);
}

export const ecommerceEvents = [
  'page_view', 'view_item', 'view_item_list', 'add_to_cart', 'remove_from_cart',
  'view_cart', 'begin_checkout', 'purchase', 'generate_lead',
];
