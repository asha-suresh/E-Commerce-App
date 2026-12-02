import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import Price from '../components/Price';
import { ErrorState, SkeletonGrid } from '../components/States';
import { listProducts } from '../api/productApi';
import { getErrorMessage } from '../api/client';
import { useAsync, useCategories } from '../hooks';
import { useAuth } from '../context/AuthContext';
import { formatPrice, productView } from '../utils';

const CAT_TINTS = ['#f6e7df', '#e3ecf5', '#e7f1e6', '#f3e8f3', '#f5efdc', '#e4eef0'];
const BUDGETS = [25, 50, 100, 250];

/** The biggest current deal, shown as a live product in the hero. */
function Spotlight({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="spotlight">
      <div className="spotlight-img">
        <ProductImage url={product.images[0]} name={product.name} />
        {product.discount > 0 && <span className="sale-badge lg">−{Math.round(product.discount)}%</span>}
      </div>
      <div className="spotlight-body">
        <span className="eyebrow dark">{product.discount > 0 ? 'Deal of the day' : 'Just in'}</span>
        <strong className="spotlight-name">{product.name}</strong>
        <Price product={product} />
      </div>
    </Link>
  );
}

function GuestBand() {
  return (
    <section className="cta-band">
      <div>
        <h2>New here? Create a free account</h2>
        <p>Browse everything without signing in. An account lets you fill a cart, save a wishlist, check out securely and track your orders.</p>
      </div>
      <div className="cta-actions">
        <Link to="/register" className="btn btn-primary btn-lg">Create account</Link>
        <Link to="/login" className="btn btn-outline btn-lg">Sign in</Link>
      </div>
    </section>
  );
}

function WelcomeBand({ name }) {
  return (
    <section className="welcome-band">
      <span>Welcome back{name ? `, ${name}` : ''}!</span>
      <div>
        <Link to="/orders"><Icon name="receipt" size={18} /> My orders</Link>
        <Link to="/wishlist"><Icon name="heart" size={18} /> Wishlist</Link>
        <Link to="/cart"><Icon name="cart" size={18} /> Cart</Link>
      </div>
    </section>
  );
}

export default function HomePage() {
  const { isAuthenticated, username } = useAuth();
  const { categories } = useCategories();
  // One request covers the spotlight, deals, budget tiles and new arrivals.
  const { data, loading, error, reload } = useAsync(
    () => listProducts({ pageNo: 0, pageSize: 60, sortBy: 'createdAt', sortDir: 'desc' }), []
  );
  const products = (data?.items ?? []).map(productView);
  const latest = products.slice(0, 8);
  const deals = products.filter((p) => p.discount > 0).sort((a, b) => b.discount - a.discount);
  const spotlight = deals[0] ?? products[0];
  const budgets = BUDGETS.map((max) => ({ max, count: products.filter((p) => p.finalPrice != null && p.finalPrice <= max).length }))
    .filter((b) => b.count > 0);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">New season, new finds</span>
          <h1>Things you'll love,<br />at prices you'll like.</h1>
          <p>Browse the full collection, save favourites to your wishlist and check out securely in a few clicks.</p>
          <div className="hero-ctas">
            <Link to="/shop" className="btn btn-primary btn-lg">Shop now</Link>
            {deals.length > 0
              ? <Link to="/shop?deals=1" className="btn btn-ghost-light btn-lg">See deals</Link>
              : !isAuthenticated && <Link to="/register" className="btn btn-ghost-light btn-lg">Create account</Link>}
          </div>
        </div>
        <div className="hero-art">
          <div className="blob b1" aria-hidden="true" /><div className="blob b2" aria-hidden="true" />
          {spotlight && <Spotlight product={spotlight} />}
        </div>
      </section>

      <ul className="perks">
        <li><Icon name="truck" /><div><strong>Fast delivery</strong><span>Straight to your door</span></div></li>
        <li><Icon name="lock" /><div><strong>Secure payments</strong><span>Powered by Stripe</span></div></li>
        <li><Icon name="return" /><div><strong>Easy returns</strong><span>Changed your mind? No problem</span></div></li>
      </ul>

      {isAuthenticated ? <WelcomeBand name={username} /> : null}

      {categories.length > 0 && (
        <section className="section">
          <div className="section-head"><h2>Shop by category</h2><Link to="/shop" className="link">View all</Link></div>
          <div className="cat-grid">
            {categories.map((c, i) => {
              const count = products.filter((p) => p.category === c).length;
              return (
                <Link key={c} to={`/shop?category=${encodeURIComponent(c)}`} className="cat-tile" style={{ background: CAT_TINTS[i % CAT_TINTS.length] }}>
                  <span className="cat-letter">{c[0]?.toUpperCase()}</span>
                  <span><span className="cat-name">{c}</span>{count > 0 && <span className="cat-count">{count} {count === 1 ? "item" : "items"}</span>}</span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {deals.length > 0 && (
        <section className="section">
          <div className="section-head"><h2><Icon name="tag" /> Today's deals</h2><Link to="/shop?deals=1" className="link">All deals</Link></div>
          <div className="product-grid">{deals.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}

      {!isAuthenticated && <GuestBand />}

      <section className="section">
        <div className="section-head"><h2>New arrivals</h2><Link to="/shop" className="link">Shop all</Link></div>
        {loading ? <SkeletonGrid count={8} />
          : error ? <ErrorState message={getErrorMessage(error, 'Could not load products.')} onRetry={reload} />
          : latest.length === 0 ? <p className="muted">No products yet. Check back soon.</p>
          : <div className="product-grid">{latest.map((p) => <ProductCard key={p.id} product={p} />)}</div>}
      </section>

      {budgets.length > 1 && (
        <section className="section">
          <div className="section-head"><h2>Shop by budget</h2></div>
          <div className="budget-grid">
            {budgets.map((b) => (
              <Link key={b.max} to={`/shop?max=${b.max}`} className="budget-tile">
                <span className="muted small">Under</span>
                <strong>{formatPrice(b.max).replace(/\.00$/, '')}</strong>
                <span className="muted small">{b.count} {b.count === 1 ? "item" : "items"}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
