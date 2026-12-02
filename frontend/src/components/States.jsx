import { Link } from 'react-router-dom';
import Icon from './Icon';

export function Loading({ label = 'Loading…' }) {
  return <div className="state"><span className="spinner" /><span>{label}</span></div>;
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state state-error">
      <Icon name="alert" size={28} />
      <p>{message}</p>
      {onRetry && <button className="btn btn-outline" onClick={onRetry}><Icon name="refresh" size={18} /> Try again</button>}
    </div>
  );
}

export function EmptyState({ icon = 'box', title, children, action }) {
  return (
    <div className="state empty">
      <span className="empty-icon"><Icon name={icon} size={30} /></span>
      <h2>{title}</h2>
      {children && <p className="muted">{children}</p>}
      {action && <Link to={action.to} className="btn btn-primary">{action.label}</Link>}
    </div>
  );
}

export function SkeletonGrid({ count = 8 }) {
  return (
    <div className="product-grid">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="product-card skeleton"><div className="sk-media" /><div className="sk-line" /><div className="sk-line short" /></div>
      ))}
    </div>
  );
}
