import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductImage from '../components/ProductImage';
import QuantityStepper from '../components/QuantityStepper';
import { EmptyState, ErrorState, Loading } from '../components/States';
import { useShop } from '../context/ShopContext';
import { getErrorMessage } from '../api/client';
import { formatPrice } from '../utils';

const NO_ID = 'Needs a cart item id from the backend (see README)';

export function OrderSummary({ subtotal, count, children }) {
  return (
    <aside className="summary">
      <h2>Order summary</h2>
      <dl>
        <div><dt>Items ({count})</dt><dd>{formatPrice(subtotal)}</dd></div>
        <div><dt>Delivery</dt><dd className="muted">Calculated at payment</dd></div>
        <div className="total"><dt>Total</dt><dd>{formatPrice(subtotal)}</dd></div>
      </dl>
      {children}
      <p className="secure-note"><Icon name="lock" size={16} /> Payments are processed securely by Stripe</p>
    </aside>
  );
}

export default function CartPage() {
  const { cart, cartCount, subtotal, updateQuantity, removeFromCart, refreshCart, busy } = useShop();

  if (cart.loading && !cart.loaded) return <Loading label="Loading your cart…" />;
  if (cart.error && !cart.items.length) return <ErrorState message={getErrorMessage(cart.error, 'Could not load your cart.')} onRetry={refreshCart} />;
  if (!cart.items.length) {
    return <EmptyState icon="cart" title="Your cart is empty" action={{ to: '/shop', label: 'Start shopping' }}>Items you add will show up here.</EmptyState>;
  }

  return (
    <div className="cart-page">
      <h1>Your cart <span className="muted">({cartCount})</span></h1>
      {import.meta.env.DEV && cart.items.some((l) => !l.id) && (
        <p className="dev-note">
          <Icon name="alert" size={18} />
          <span>Dev note: changing quantities and removing items are switched off because <code>CartItemsDto</code> has no
          cart item id. Add <code>cartItemId</code> to it and they turn on automatically. (Only shown in development.)</span>
        </p>
      )}
      <div className="cart-layout">
        <ul className="lines">
          {cart.items.map((line) => (
            <li key={line.id ?? line.productId} className="line">
              <Link to={`/product/${line.productId}`} className="line-img"><ProductImage url={line.image} name={line.name} /></Link>
              <div className="line-main">
                <Link to={`/product/${line.productId}`} className="line-name">{line.name}</Link>
                <span className="muted small">{formatPrice(line.price)} each</span>
                <div className="line-controls">
                  <QuantityStepper value={line.quantity} disabled={!line.id || busy[line.productId] === 'cart'}
                    onChange={(q) => updateQuantity(line, q)} title={line.id ? undefined : NO_ID} />
                  <button className="text-btn" onClick={() => removeFromCart(line)} disabled={!line.id} title={line.id ? 'Remove' : NO_ID}>
                    <Icon name="trash" size={17} /> Remove
                  </button>
                </div>
              </div>
              <strong className="line-total">{formatPrice(line.price * line.quantity)}</strong>
            </li>
          ))}
        </ul>
        <OrderSummary subtotal={subtotal} count={cartCount}>
          <Link to="/checkout" className="btn btn-primary btn-lg block">Proceed to checkout</Link>
          <Link to="/shop" className="btn btn-link block">Continue shopping</Link>
        </OrderSummary>
      </div>
    </div>
  );
}
