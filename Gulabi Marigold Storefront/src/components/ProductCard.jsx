import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { categoryName, formatPrice, getProductPrice } from '../data/products';
import { useStore } from '../store/StoreContext';

export default function ProductCard({ product, priority = false }) {
  const { addToCart, toggleWishlist, wishlist, setQuickView } = useStore();
  const saved = wishlist.includes(product.id);
  const price = getProductPrice(product);

  return (
    <article className="product-card" data-product-id={product.id}>
      <div className="product-image-wrap">
        <Link to={`/product/${product.slug}`} className="product-image-link" aria-label={`View ${product.name}`}>
          <img src={product.images[0]} alt={`${product.name} — ${product.colour}`} loading="eager" />
        </Link>
        <div className="product-badges">
          {product.badge && <span className={`product-badge ${product.preOrder ? 'preorder-badge' : ''}`}>{product.badge}</span>}
        </div>
        <button
          className={`wishlist-button ${saved ? 'saved' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          title={saved ? 'Saved to wishlist' : 'Add to wishlist'}
        ><Heart size={17} fill={saved ? 'currentColor' : 'none'} /></button>
        <button className="quick-view-button" onClick={() => setQuickView(product)} aria-label={`Quick view ${product.name}`}>
          <Eye size={16} /><span>Quick view</span>
        </button>
      </div>
      <div className="product-card-body">
        <span className="product-category">{categoryName(product.category)}</span>
        <Link to={`/product/${product.slug}`} className="product-title">{product.name}</Link>
        <p className="product-meta">{product.colour}</p>
        <div className="product-price-row">
          <span className="product-price">{formatPrice(price)}</span>
          {product.preOrder && <span className="preorder-text">Pre-order</span>}
        </div>
        <button className="add-to-basket" onClick={() => addToCart(product)}>
          <ShoppingBag size={16} />{product.preOrder ? 'Pre-Order Now' : 'Add to Basket'}
        </button>
      </div>
    </article>
  );
}
