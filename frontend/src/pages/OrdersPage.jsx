import { useState } from 'react';
import Icon from '../components/Icon';
import ProductImage from '../components/ProductImage';
import { EmptyState, ErrorState, Loading } from '../components/States';
import { listOrders } from '../api/orderApi';
import { getErrorMessage } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useAsync } from '../hooks';
import { STATUS_TONE, formatDate, formatPrice, orderView, statusLabel } from '../utils';

const STEPS = ['PENDING', 'PROCESSING', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED'];

function Progress({ status }) {
  const idx = STEPS.indexOf(status === 'SUCCESS' || status === 'PAID' ? 'PROCESSING' : status);
  if (idx < 0) return null;
  return (
    <ol className="progress">
      {STEPS.map((s, i) => <li key={s} className={i <= idx ? 'done' : ''}><span />{statusLabel(s)}</li>)}
    </ol>
  );
}

function OrderCard({ order }) {
  const [open, setOpen] = useState(false);
  const o = orderView(order);
  return (
    <article className="order">
      <header className="order-head" onClick={() => setOpen((v) => !v)}>
        <div><span className="muted small">Order</span><strong className="mono">#{String(o.id ?? '').slice(0, 8).toUpperCase() || '—'}</strong></div>
        <div><span className="muted small">Placed</span><span>{formatDate(o.date)}</span></div>
        <div><span className="muted small">Total</span><strong>{formatPrice(o.total)}</strong></div>
        <span className={`status tone-${STATUS_TONE[o.status] || 'grey'}`}>{statusLabel(o.status)}</span>
        <button className="icon-plain" aria-expanded={open} aria-label="Show order details"><Icon name="chevronDown" className={open ? 'flip' : ''} /></button>
      </header>
      {open && (
        <div className="order-body">
          <Progress status={o.status} />
          {o.lines.length ? (
            <ul className="review-lines">
              {o.lines.map((l, i) => (
                <li key={i}>
                  <div className="review-img"><ProductImage url={l.image} name={l.name} /><b>{l.quantity}</b></div>
                  <span className="grow">{l.name}</span>
                  <span>{formatPrice(l.price * l.quantity)}</span>
                </li>
              ))}
            </ul>
          ) : <p className="muted">Item details aren't available for this order.</p>}
          <p className="muted small mono">Order ID: {o.id}</p>
        </div>
      )}
    </article>
  );
}

export default function OrdersPage() {
  const { ensureUserId } = useAuth();
  const { data, loading, error, reload } = useAsync(async () => listOrders(await ensureUserId()), [ensureUserId]);

  if (loading) return <Loading label="Loading your orders…" />;
  if (error) {
    // 404 here almost always means order-service's controller isn't mapped under /api/order (see README).
    const msg = error.response?.status === 404
      ? "We couldn't reach the orders service. Please try again later."
      : getErrorMessage(error, 'Could not load your orders.');
    return <ErrorState message={msg} onRetry={reload} />;
  }

  const orders = [...(data ?? [])].sort((a, b) => new Date(orderView(b).date || 0) - new Date(orderView(a).date || 0));
  if (!orders.length) {
    return <EmptyState icon="receipt" title="No orders yet" action={{ to: '/shop', label: 'Start shopping' }}>When you place an order it will appear here.</EmptyState>;
  }
  return (
    <div className="orders-page">
      <h1>My orders</h1>
      <div className="orders">{orders.map((o, i) => <OrderCard key={orderView(o).id ?? i} order={o} />)}</div>
    </div>
  );
}
