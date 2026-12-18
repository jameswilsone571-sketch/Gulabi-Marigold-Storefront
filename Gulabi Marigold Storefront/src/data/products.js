export const categories = [
  { id: 'bags', name: 'Bags & Totes', shortName: 'Bags', image: '/images/tote-pink-lemon.webp', description: 'Colourful carries for everyday moments.' },
  { id: 'pouches', name: 'Makeup & Travel Pouches', shortName: 'Pouches', image: '/images/pouch-set-red-heart.webp', description: 'Little zip pouches with plenty of personality.' },
  { id: 'sets', name: 'Matching Sets', shortName: 'Matching sets', image: '/images/pouch-set-botanical.webp', description: 'Coordinated pieces, ready to mix and match.' },
  { id: 'home', name: 'Home & Tableware', shortName: 'Home & tableware', image: '/images/tray-blue-leaf.webp', description: 'Decorative pieces for table and gifting.' },
];

// Demo catalogue: every image is supplied by the business. Prices and stock are
// intentionally null until the owner adds confirmed product information.
const productSeed = [
  {
    id: 'gm-001', slug: 'aqua-lemon-striped-tote', name: 'Aqua Lemon Striped Tote',
    category: 'bags', images: ['/images/tote-aqua-lemon.webp'],
    description: 'A cheerful aqua stripe with sunny yellow lemon motifs, presented in the Gulabi Marigold collection.',
    colour: 'Aqua, yellow & white', colours: ['blue', 'yellow'], pattern: 'Striped & lemon print',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-001', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: true, tags: ['gift', 'everyday'], badge: 'Featured',
  },
  {
    id: 'gm-002', slug: 'pink-lemon-stripe-tote', name: 'Pink Lemon Stripe Tote',
    category: 'bags', images: ['/images/tote-pink-lemon.webp'],
    description: 'Soft pink stripes and golden lemon motifs make this tote a colourful addition to everyday carries.',
    colour: 'Pink, cream & yellow', colours: ['pink', 'yellow'], pattern: 'Striped & lemon print',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-002', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: true, tags: ['gift'], badge: 'Featured',
  },
  {
    id: 'gm-003', slug: 'pink-dot-everyday-tote', name: 'Pink Dot Everyday Tote',
    category: 'bags', images: ['/images/tote-pink-dot.webp'],
    description: 'Bright pink with deep green polka dots and diagonal stitching for a playful, decorative look.',
    colour: 'Pink & deep green', colours: ['pink', 'green'], pattern: 'Polka dot',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-003', stockStatus: 'pre-order',
    preOrder: true, preOrderMessage: 'Estimated availability: to be confirmed with Gulabi Marigold.', featured: true, tags: ['gift'], badge: 'Pre-order',
  },
  {
    id: 'gm-004', slug: 'lime-lavender-dot-tote', name: 'Lime Lavender Dot Tote',
    category: 'bags', images: ['/images/tote-lime-dot.webp'],
    description: 'A vivid lime base with lavender dots and diagonal stitching, shown in the supplied product photography.',
    colour: 'Lime & lavender', colours: ['green', 'purple'], pattern: 'Polka dot',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-004', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: false, tags: ['gift'], badge: '',
  },
  {
    id: 'gm-005', slug: 'pink-botanical-leopard-tote', name: 'Pink Botanical Leopard Tote',
    category: 'bags', images: ['/images/tote-pink-leopard.webp'],
    description: 'A vivid pink print of botanical leaves, birds and leopard motifs with pink striped trim.',
    colour: 'Pink & multicolour', colours: ['pink', 'multicolour'], pattern: 'Animal & botanical print',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-005', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: false, tags: ['gift'], badge: '',
  },
  {
    id: 'gm-006', slug: 'purple-floral-weekender', name: 'Purple Floral Weekender',
    category: 'bags', images: ['/images/duffel-purple-floral.webp'],
    description: 'A rich floral print in plum, purple and green tones, with a coordinated purple trim.',
    colour: 'Plum, purple & green', colours: ['purple', 'green', 'multicolour'], pattern: 'Floral print',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-006', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: false, tags: ['gift'], badge: '',
  },
  {
    id: 'gm-007', slug: 'pink-burgundy-dot-shoulder-bag', name: 'Pink Burgundy Dot Shoulder Bag',
    category: 'bags', images: ['/images/shoulder-pink-burgundy-dot.webp'],
    description: 'A curved shoulder silhouette in pink with burgundy dots and diagonal stitching.',
    colour: 'Pink & burgundy', colours: ['pink', 'red'], pattern: 'Polka dot',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-007', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: false, tags: ['gift'], badge: '',
  },
  {
    id: 'gm-008', slug: 'pink-red-dot-shoulder-bag', name: 'Pink Red Dot Shoulder Bag',
    category: 'bags', images: ['/images/shoulder-pink-red-dot.webp'],
    description: 'A cheerful pink shoulder bag with red dots, decorative stitching and a curved silhouette.',
    colour: 'Pink & red', colours: ['pink', 'red'], pattern: 'Polka dot',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-008', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: false, tags: ['gift'], badge: '',
  },
  {
    id: 'gm-009', slug: 'red-heart-stripe-pouch-set', name: 'Red Heart Stripe Pouch Set',
    category: 'pouches', images: ['/images/pouch-set-red-heart.webp'],
    description: 'Coordinated zip pouches in red and cream stripes with heart motifs, shown in three complementary sizes.',
    colour: 'Red & cream', colours: ['red', 'pink'], pattern: 'Striped & heart print',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-009', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: true, tags: ['gift', 'matching-set'], badge: 'Featured', setVariation: 'Coordinated set shown',
  },
  {
    id: 'gm-010', slug: 'botanical-print-pouch-set', name: 'Botanical Print Pouch Set',
    category: 'pouches', images: ['/images/pouch-set-botanical.webp', '/images/pouch-set-botanical-alt.webp'],
    description: 'Botanical bird and foliage prints across a natural cream backdrop, shown as a coordinated pouch set.',
    colour: 'Cream, green & multicolour', colours: ['green', 'multicolour'], pattern: 'Botanical & bird print',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-010', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: true, tags: ['gift', 'matching-set'], badge: 'Featured', setVariation: 'Coordinated set shown',
  },
  {
    id: 'gm-011', slug: 'blue-gingham-pouch-set', name: 'Blue Gingham Pouch Set',
    category: 'pouches', images: ['/images/pouch-set-blue-check.webp'],
    description: 'Blue and cream gingham with diamond stitching, shown in a coordinated set of zip pouches.',
    colour: 'Blue & cream', colours: ['blue'], pattern: 'Gingham check',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-011', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: false, tags: ['gift', 'matching-set'], badge: '', setVariation: 'Coordinated set shown',
  },
  {
    id: 'gm-012', slug: 'red-festive-print-pouch', name: 'Red Festive Print Pouch',
    category: 'pouches', images: ['/images/pouch-red-festive.webp'],
    description: 'A festive red print with cream trees, snowfall details and golden stars.',
    colour: 'Red, cream & gold', colours: ['red', 'yellow'], pattern: 'Festive tree print',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-012', stockStatus: 'pre-order',
    preOrder: true, preOrderMessage: 'Estimated availability: to be confirmed with Gulabi Marigold.', featured: false, tags: ['gift'], badge: 'Pre-order',
  },
  {
    id: 'gm-013', slug: 'blue-leaf-pedestal-tray', name: 'Blue Leaf Pedestal Tray',
    category: 'home', images: ['/images/tray-blue-leaf.webp'],
    description: 'A round pedestal tray with a warm wood-toned rim and a blue botanical leaf print across the serving surface.',
    colour: 'Wood-toned & blue', colours: ['blue'], pattern: 'Blue botanical print',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-013', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: true, tags: ['gift'], badge: 'Featured',
  },
  {
    id: 'gm-014', slug: 'rose-floral-serving-tray', name: 'Rose Floral Serving Tray',
    category: 'home', images: ['/images/tray-rose-floral.webp'],
    description: 'A serving piece with a warm wood-toned frame, rose floral panels and a central bowl detail.',
    colour: 'Wood-toned & rose', colours: ['pink', 'red'], pattern: 'Rose floral print',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-014', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: false, tags: ['gift'], badge: '',
  },
  {
    id: 'gm-015', slug: 'blue-botanical-serving-board', name: 'Blue Botanical Serving Board',
    category: 'home', images: ['/images/serving-board-blue.webp'],
    description: 'A dark wood-toned serving board with a pale blue botanical panel and three round bowls.',
    colour: 'Dark wood-toned & blue', colours: ['blue'], pattern: 'Botanical print',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-015', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: false, tags: ['gift'], badge: '',
  },
  {
    id: 'gm-016', slug: 'floral-serving-board-with-bowls', name: 'Floral Serving Board with Bowls',
    category: 'home', images: ['/images/serving-board-floral.webp'],
    description: 'A decorative wood-toned board with floral panels and three round bowls, styled for serving and gifting.',
    colour: 'Wood-toned & multicolour', colours: ['multicolour', 'pink'], pattern: 'Floral print',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-016', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: false, tags: ['gift'], badge: '',
  },
  {
    id: 'gm-017', slug: 'elephant-decorative-plate', name: 'Elephant Decorative Plate',
    category: 'home', images: ['/images/plate-elephant.webp'],
    description: 'A scalloped decorative plate with a colourful elephant, lotus flowers and botanical illustrations.',
    colour: 'Cream, grey & multicolour', colours: ['multicolour', 'green', 'pink'], pattern: 'Elephant & lotus print',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-017', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: false, tags: ['gift'], badge: '',
  },
  {
    id: 'gm-018', slug: 'lotus-decorative-plate', name: 'Lotus Decorative Plate',
    category: 'home', images: ['/images/plate-lotus.webp'],
    description: 'A vibrant yellow plate with pink lotus flowers, green stems and a scalloped rim.',
    colour: 'Yellow, pink & green', colours: ['yellow', 'pink', 'green'], pattern: 'Lotus print',
    regularPrice: null, salePrice: null, sku: 'GM-DEMO-018', stockStatus: 'demo',
    preOrder: false, preOrderMessage: '', featured: false, tags: ['gift'], badge: '',
  },
];

export const products = productSeed.map((product) => ({
  colourOptions: [],
  sizeOptions: [],
  ...product,
}));

export const getProductBySlug = (slug) => products.find((product) => product.slug === slug);
export const getProductById = (id) => products.find((product) => product.id === id);
export const getProductPrice = (product) => product.salePrice ?? product.regularPrice ?? null;
export const formatPrice = (price) => typeof price === 'number' ? `£${price.toFixed(2)}` : '£XX.XX';
export const categoryName = (id) => categories.find((category) => category.id === id)?.name || 'Gulabi Marigold';
