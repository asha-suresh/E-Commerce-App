import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import Price from '../components/Price';
import QuantityStepper from '../components/QuantityStepper';
import { EmptyState, ErrorState, Loading } from '../components/States';
import { getProduct, getProductInfo, listProducts } from '../api/productApi';
import { getErrorMessage } from '../api/client';
import { useAsync } from '../hooks';
import { useShop } from '../context/ShopContext';
import { formatPrice, productView } from '../utils';

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, inWishlist, busy } = useShop();
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);

  // /get returns the entity with images; if that fails (e.g. the image serialisation bug), fall back to /get/info.
  const { data, loading, error, reload } = useAsync(async () => {
    try {
      return await getProduct(id, { silent: true });
    } catch (err) {
      if (err.response?.status === 404) throw err;
      return getProductInfo(id);
    }
  }, [id]);

  const product = data ? productView(data) : null;
  const related = useAsync(
    () => (product?.category ? listProducts({ pageNo: 0, pageSize: 60 }) : Promise.resolve(null)),
    [product?.category]
  );

  if (loading) return <Loading label="Loading product…" />;
  if (error) {
    return error.response?.status === 404 || error.response?.status === 400
      ? <EmptyState title="Product not found" action={{ to: '/shop', label: 'Back to shop' }}>It may have been removed.</EmptyState>
      : <ErrorState message={getErrorMessage(error, 'Could not load this product.')} onRetry={reload} />;
  }
  if (!product) return null;

  const saved = Boolean(inWishlist(product.id));
  const others = (related.data?.items ?? []).map(productView)
    .filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const images = product.images.length ? product.images : [null];

  const buyNow = async () => {
    if (await addToCart(product.id, qty, product.name)) navigate('/cart');
  };

  return (
    <div className="product-page">
      <nav className="crumbs">
        <Link to="/">Home</Link><span>/</span>
        {product.category && <><Link to={`/shop?category=${encodeURIComponent(product.category)}`}>{product.category}</Link><span>/</span></>}
        <span className="ellipsis">{product.name}</span>
      </nav>

      <div className="pdp">
        <div className="gallery">
          <div className="gallery-main">
            <ProductImage url={images[active]} name={product.name} />
            {product.discount > 0 && <span className="sale-badge lg">−{Math.round(product.discount)}%</span>}
          </div>
          {images.length > 1 && (
            <div className="gallery-thumbs">
              {images.map((url, i) => (
                <button key={url ?? i} className={i === active ? 'active' : ''} onClick={() => setActive(i)} aria-label={`Image ${i + 1}`}>
                  <ProductImage url={url} name={product.name} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pdp-info">
          {product.category && <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="product-cat">{product.category}</Link>}
          <h1>{product.name}</h1>
          <Price product={product} large />
          {product.discount > 0 && product.price != null && (
            <p className="save-note">You save {formatPrice(product.price - product.finalPrice)} ({Math.round(product.discount)}% off)</p>
          )}
          {product.description && <p className="pdp-desc">{product.description}</p>}

          <div className="buy-row">
            <QuantityStepper value={qty} onChange={setQty} />
            <button className="btn btn-primary btn-lg grow" onClick={() => addToCart(product.id, qty, product.name)} disabled={busy[product.id] === 'cart'}>
              <Icon name="cart" /> {busy[product.id] === 'cart' ? 'Adding…' : 'Add to cart'}
            </button>
            <button className={`icon-toggle ${saved ? 'on' : ''}`} onClick={() => toggleWishlist(product.id, product.name)}
              disabled={busy[product.id] === 'wish'} aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}>
              <Icon name={saved ? 'heartFilled' : 'heart'} />
            </button>
          </div>
          <button className="btn btn-dark btn-lg block" onClick={buyNow} disabled={busy[product.id] === 'cart'}>Buy now</button>

          <ul className="pdp-perks">
            <li><Icon name="truck" size={18} /> Fast delivery to your door</li>
            <li><Icon name="lock" size={18} /> Secure checkout with Stripe</li>
            <li><Icon name="return" size={18} /> Easy returns</li>
          </ul>

          {product.details && (
            <details className="pdp-details" open>
              <summary>Product details</summary>
              <p className="pre">{product.details}</p>
            </details>
          )}
        </div>
      </div>

      {others.length > 0 && (
        <section className="section">
          <div className="section-head"><h2>More in {product.category}</h2></div>
          <div className="product-grid">{others.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}
    </div>
  );
}
