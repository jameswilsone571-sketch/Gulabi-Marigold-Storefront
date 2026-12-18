# Gulabi Marigold — ecommerce design preview

A responsive React + Vite storefront demo built around the supplied Gulabi Marigold logo and authentic product photography.

## Run the demo

```bash
npm install
npm run dev
```

The development server binds to `0.0.0.0` on port `5173`. Create a production build with `npm run build`.

## What is included

- Editorial homepage with collections, featured products, gifting, brand story, gallery and newsletter demo.
- Filterable shop with search, category/colour filters, sorting, mobile filter drawer and recently viewed products.
- Product detail galleries, image zoom, editable options, related products, wishlist and sample pre-order states.
- Persistent browser basket, cart drawer, full basket page and payment-safe demo checkout.
- Wedding and corporate gifting enquiry forms, contact form, about page, account preview and informational pages.
- Responsive layouts, accessible controls, empty states, SEO metadata and product structured-data readiness.
- GA4 event bridge in `src/lib/analytics.js`; no tracking ID is inserted.

## Edit the catalogue

Product content is centralized in `src/data/products.js`. Each product supports its ID, slug, name, category, images, description, regular/sale price, colour options, size options, set variation, SKU, stock status, pre-order status/message, featured status and tags.

The uploaded folder contained the logo plus **19 product photographs**. All 19 are used across 18 demo products; the botanical pouch set uses two supplied photographs as its gallery. No additional stock or AI-generated product images are used.

Prices are intentionally `null` and display as **£XX.XX** until confirmed prices are added. Set `regularPrice` or `salePrice` to a numeric GBP value to activate price filters and live basket/checkout calculations. Stock and delivery information remain editable and should be confirmed by the business.

Brand text and shipping configuration are in `src/data/site.js`. The announcement, contact email, delivery options, free-shipping threshold and carrier-integration note are editable there.

## Important demo boundaries

- No real payment, card details, order, email, shipping rate, analytics account or business integration is connected.
- Checkout card fields are disabled and the completion screen explicitly says that no transaction occurred.
- Enquiry and newsletter forms show demo success states only; they do not send or store submissions.
- Basket, wishlist and recently viewed preferences use local browser storage.
- Social icons are editable placeholders because no business social profiles were supplied.
- `public/sitemap.xml` and `public/robots.txt` contain a clearly marked placeholder domain for replacement with the confirmed production domain.

## WordPress / WooCommerce handover

The component structure is designed to be recreated with WordPress, WooCommerce, Stripe and a shipping integration:

- Map `products.js` to WooCommerce products, variations, categories and editable metadata.
- Map the basket/checkout state to WooCommerce cart and customer sessions.
- Connect Stripe through WooCommerce; never place card data in the React demo.
- Add a production shipping method/carrier integration and configure delivery estimates and any free-shipping threshold.
- Use a production form/email service for contact and gifting enquiries.
- Connect GA4 through the event bridge and add the confirmed tracking ID only in production.
- Replace placeholder policy content, social links, sitemap domain and product specifications after business review.
