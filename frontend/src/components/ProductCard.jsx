import { Link } from 'react-router-dom';
import Icon from './Icon';
import ProductImage from './ProductImage';
import Price from './Price';
import { useShop } from '../context/ShopContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, inWishlist, busy } = useShop();
  const p = product;
  const saved = Boolean(inWishlist(p.id));

  return (
    <article className="product-card">
      <Link to={`/product/${p.id}`} className="product-card-media">
        <ProductImage url={p.images[0]} name={p.name} />
        {p.discount > 0 && <span className="sale-badge">−{Math.round(p.discount)}%</span>}
      </Link>
      <button
        className={`wish-btn ${saved ? 'on' : ''}`}
        onClick={() => toggleWishlist(p.id, p.name)}
        disabled={busy[p.id] === 'wish'}
        aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
        title={saved ? 'In your wishlist' : 'Save to wishlist'}
      >
        <Icon name={saved ? 'heartFilled' : 'heart'} size={19} />
      </button>
      <div className="product-card-body">
        {p.category && <Link to={`/shop?category=${encodeURIComponent(p.category)}`} className="product-cat">{p.category}</Link>}
        <Link to={`/product/${p.id}`} className="product-name">{p.name}</Link>
        <div className="product-card-foot">
          <Price product={p} />
          <button className="add-btn" onClick={() => addToCart(p.id, 1, p.name)} disabled={busy[p.id] === 'cart'} aria-label={`Add ${p.name} to cart`}>
            {busy[p.id] === 'cart' ? <span className="spinner small" /> : <Icon name="plus" size={20} />}
          </button>
        </div>
      </div>
    </article>
  );
}
