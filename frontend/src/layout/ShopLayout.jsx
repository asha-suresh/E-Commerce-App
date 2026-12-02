import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import ErrorBoundary from '../components/ErrorBoundary';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { useCategories } from '../hooks';

function AccountMenu() {
  const { isAuthenticated, username, email, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  if (!isAuthenticated) {
    return <Link to="/login" className="header-action"><Icon name="user" /><span className="hide-sm">Sign in</span></Link>;
  }
  const display = username || email?.split('@')[0] || 'Account';
  return (
    <div className="account" ref={ref}>
      <button className="header-action" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <Icon name="user" /><span className="hide-sm ellipsis">Hi, {display}</span><Icon name="chevronDown" size={16} />
      </button>
      {open && (
        <div className="menu" role="menu">
          <div className="menu-head"><strong className="ellipsis">{display}</strong><span className="muted small ellipsis">{email}</span></div>
          <Link to="/orders" role="menuitem"><Icon name="receipt" size={18} /> My orders</Link>
          <Link to="/wishlist" role="menuitem"><Icon name="heart" size={18} /> Wishlist</Link>
          <Link to="/cart" role="menuitem"><Icon name="cart" size={18} /> Cart</Link>
          <button role="menuitem" onClick={logout}><Icon name="logout" size={18} /> Sign out</button>
        </div>
      )}
    </div>
  );
}

function SearchBox() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  useEffect(() => { setQ(params.get('q') || ''); }, [params]);
  const submit = (e) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (q.trim()) next.set('q', q.trim());
    navigate(`/shop${next.toString() ? `?${next}` : ''}`);
  };
  return (
    <form className="search" onSubmit={submit} role="search">
      <Icon name="search" size={19} />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" aria-label="Search products" />
    </form>
  );
}

export default function ShopLayout() {
  const { cartCount, wishlistCount } = useShop();
  const { isAuthenticated } = useAuth();
  const { categories } = useCategories();
  const { pathname, search } = useLocation();
  const active = new URLSearchParams(search).get('category');

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="shop">
      {!isAuthenticated && (
        <div className="announce">
          Browse freely. <Link to="/login">Sign in</Link> or <Link to="/register">create an account</Link> to start shopping.
        </div>
      )}
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="logo">Shop<span>Ease</span></Link>
          <SearchBox />
          <nav className="header-actions">
            <Link to="/wishlist" className="header-action" aria-label={`Wishlist, ${wishlistCount} items`}>
              <span className="icon-badge"><Icon name="heart" />{wishlistCount > 0 && <b>{wishlistCount}</b>}</span>
              <span className="hide-sm">Wishlist</span>
            </Link>
            <Link to="/cart" className="header-action" aria-label={`Cart, ${cartCount} items`}>
              <span className="icon-badge"><Icon name="cart" />{cartCount > 0 && <b>{cartCount}</b>}</span>
              <span className="hide-sm">Cart</span>
            </Link>
            <AccountMenu />
          </nav>
        </div>
        <nav className="cat-bar" aria-label="Categories">
          <div className="cat-bar-inner">
            <NavLink to="/shop" end className={() => `cat-link ${pathname === '/shop' && !active ? 'active' : ''}`}>All products</NavLink>
            {categories.map((c) => (
              <Link key={c} to={`/shop?category=${encodeURIComponent(c)}`} className={`cat-link ${active === c ? 'active' : ''}`}>{c}</Link>
            ))}
          </div>
        </nav>
      </header>

      <main className="site-main">
        <ErrorBoundary resetKey={pathname + search}>
          <Outlet />
        </ErrorBoundary>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <Link to="/" className="logo light">Shop<span>Ease</span></Link>
            <p className="muted-light">Everything you love, delivered to your door.</p>
          </div>
          <div className="footer-cols">
            <div><h4>Shop</h4><Link to="/shop">All products</Link><Link to="/shop?sort=createdAt:desc">New arrivals</Link><Link to="/shop?deals=1">Deals</Link></div>
            <div><h4>Account</h4><Link to="/orders">Orders</Link><Link to="/wishlist">Wishlist</Link><Link to="/cart">Cart</Link></div>
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} ShopEase</div>
      </footer>
    </div>
  );
}
