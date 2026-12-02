import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductImage from '../components/ProductImage';
import { EmptyState, ErrorState, Loading } from '../components/States';
import { useShop } from '../context/ShopContext';
import { getErrorMessage } from '../api/client';
import { formatPrice } from '../utils';

export default function WishlistPage() {
  const { wishlist, refreshWishlist, addToCart, toggleWishlist, busy } = useShop();

  if (wishlist.loading && !wishlist.loaded) return <Loading label="Loading your wishlist…" />;
  if (wishlist.error && !wishlist.items.length) {
    return <ErrorState message={getErrorMessage(wishlist.error, 'Could not load your wishlist.')} onRetry={refreshWishlist} />;
  }
  if (!wishlist.items.length) {
    return <EmptyState icon="heart" title="Your wishlist is empty" action={{ to: '/shop', label: 'Discover products' }}>Tap the heart on any product to save it for later.</EmptyState>;
  }

  return (
    <div className="wishlist-page">
      <h1>Wishlist <span className="muted">({wishlist.items.length})</span></h1>
      <div className="wish-grid">
        {wishlist.items.map((w) => (
          <article key={w.id ?? w.productId} className="wish-card">
            <Link to={`/product/${w.productId}`} className="wish-media"><ProductImage url={w.image} name={w.name} /></Link>
            <div className="wish-body">
              <Link to={`/product/${w.productId}`} className="product-name">{w.name}</Link>
              <span className="price-now">{formatPrice(w.price)}</span>
              <div className="wish-actions">
                <button className="btn btn-primary grow" onClick={() => addToCart(w.productId, 1, w.name)} disabled={busy[w.productId] === 'cart'}>
                  <Icon name="cart" size={18} /> Add to cart
                </button>
                <button className="icon-toggle on" onClick={() => toggleWishlist(w.productId)} disabled={!w.id}
                  title={w.id ? 'Remove from wishlist' : 'Removing needs a wishlist item id from the backend (see README)'} aria-label="Remove from wishlist">
                  <Icon name="trash" size={19} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
