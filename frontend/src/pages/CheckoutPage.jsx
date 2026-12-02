import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductImage from '../components/ProductImage';
import Alert from '../components/Alert';
import { EmptyState, Loading } from '../components/States';
import { OrderSummary } from './CartPage';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { startCheckout } from '../api/paymentApi';
import { getErrorMessage } from '../api/client';
import { formatPrice } from '../utils';

export default function CheckoutPage() {
  const { email, username, ensureUserId } = useAuth();
  const { cart, cartCount, subtotal } = useShop();
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');

  if (cart.loading && !cart.loaded) return <Loading label="Preparing checkout…" />;
  if (!cart.items.length) {
    return <EmptyState icon="cart" title="Nothing to check out" action={{ to: '/shop', label: 'Browse products' }}>Your cart is empty.</EmptyState>;
  }

  // payment-service builds a Stripe Checkout session from the user's cart and returns its URL.
  const pay = async () => {
    setError('');
    setPaying(true);
    try {
      const res = await startCheckout(await ensureUserId());
      if (res?.sessionUrl) {
        window.location.assign(res.sessionUrl);
        return;
      }
      setError(res?.message || `Payment could not be started${res?.status ? ` (${res.status})` : ''}.`);
    } catch (err) {
      setError(getErrorMessage(err, 'Payment could not be started.'));
    }
    setPaying(false);
  };

  return (
    <div className="checkout-page">
      <nav className="crumbs"><Link to="/cart">Cart</Link><span>/</span><span>Checkout</span></nav>
      <h1>Checkout</h1>
      <div className="cart-layout">
        <div className="checkout-main">
          <section className="panel">
            <h2><span className="step">1</span> Contact</h2>
            <p><strong>{username || 'Signed in'}</strong><br /><span className="muted">{email}</span></p>
            <p className="muted small">Your order confirmation will be sent to this email.</p>
          </section>
          <section className="panel">
            <h2><span className="step">2</span> Review items</h2>
            <ul className="review-lines">
              {cart.items.map((l) => (
                <li key={l.id ?? l.productId}>
                  <div className="review-img"><ProductImage url={l.image} name={l.name} /><b>{l.quantity}</b></div>
                  <span className="grow ellipsis">{l.name}</span>
                  <span>{formatPrice(l.price * l.quantity)}</span>
                </li>
              ))}
            </ul>
            <Link to="/cart" className="link small">Edit cart</Link>
          </section>
          <section className="panel">
            <h2><span className="step">3</span> Payment</h2>
            <p className="muted">You'll enter your card and delivery details on Stripe's secure page, then come straight back here.</p>
          </section>
        </div>
        <OrderSummary subtotal={subtotal} count={cartCount}>
          <Alert>{error}</Alert>
          <button className="btn btn-primary btn-lg block" onClick={pay} disabled={paying}>
            <Icon name="lock" size={18} /> {paying ? 'Redirecting to Stripe…' : `Pay ${formatPrice(subtotal)}`}
          </button>
        </OrderSummary>
      </div>
    </div>
  );
}
