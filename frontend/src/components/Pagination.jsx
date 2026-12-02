import Icon from './Icon';

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const pages = [];
  for (let i = 0; i < totalPages; i++) {
    if (i === 0 || i === totalPages - 1 || Math.abs(i - page) <= 1) pages.push(i);
    else if (pages[pages.length - 1] !== '…') pages.push('…');
  }
  return (
    <nav className="pagination" aria-label="Pages">
      <button onClick={() => onChange(page - 1)} disabled={page === 0} aria-label="Previous page"><Icon name="chevronLeft" /></button>
      {pages.map((p, i) => p === '…'
        ? <span key={`e${i}`} className="muted">…</span>
        : <button key={p} className={p === page ? 'active' : ''} onClick={() => onChange(p)}>{p + 1}</button>)}
      <button onClick={() => onChange(page + 1)} disabled={page >= totalPages - 1} aria-label="Next page"><Icon name="chevronRight" /></button>
    </nav>
  );
}
