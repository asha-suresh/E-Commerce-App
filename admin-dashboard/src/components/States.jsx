import Icon from './Icon';

export function Loading({ label = 'Loading…' }) {
  return <div className="state"><span className="spinner" />{label}</div>;
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state state-error">
      <p>{message}</p>
      {onRetry && <button className="btn btn-ghost" onClick={onRetry}><Icon name="refresh" /> Try again</button>}
    </div>
  );
}

export function Empty({ title, children }) {
  return (
    <div className="state">
      <strong>{title}</strong>
      {children && <p className="muted">{children}</p>}
    </div>
  );
}
