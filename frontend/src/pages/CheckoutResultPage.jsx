import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { useShop } from '../context/ShopContext';

/** Stripe redirects here. Configure the session's success_url / cancel_url to /checkout/success and /checkout/cancel. */
export default function CheckoutResultPage({ success }) {
  const { refreshCart } = useShop();

  // After a successful payment the backend empties the cart asynchronously; refresh a couple of times to pick that up.
  useEffect(() => {
    if (!success) return undefined;
    refreshCart();
    const t = setTimeout(refreshCart, 3000);
    return () => clearTimeout(t);
  }, [success, refreshCart]);

  return (
    <div className="result">
      <span className={`result-icon ${success ? 'ok' : 'warn'}`}><Icon name={success ? 'check' : 'alert'} size={34} /></span>
      <h1>{success ? 'Thank you! Your payment went through.' : 'Payment cancelled'}</h1>
      <p className="muted">
        {success
          ? "We're confirming your order now. You'll get an email shortly, and you can track it in My orders."
          : "No money was taken. Your items are still in your cart whenever you're ready."}
      </p>
      <div className="result-actions">
        {success
          ? <><Link to="/orders" className="btn btn-primary btn-lg">View my orders</Link><Link to="/shop" className="btn btn-outline btn-lg">Keep shopping</Link></>
          : <><Link to="/checkout" className="btn btn-primary btn-lg">Try again</Link><Link to="/cart" className="btn btn-outline btn-lg">Back to cart</Link></>}
      </div>
    </div>
  );
}
