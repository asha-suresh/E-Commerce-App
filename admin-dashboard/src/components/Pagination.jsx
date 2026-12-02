import Icon from './Icon';

export default function Pagination({ page, totalPages, totalItems, pageSize, onPageChange, onPageSizeChange }) {
  const from = totalItems === 0 ? 0 : page * pageSize + 1;
  const to = Math.min(totalItems, (page + 1) * pageSize);
  return (
    <div className="pagination">
      <span className="muted">{from}–{to} of {totalItems}</span>
      <div className="pagination-controls">
        <label className="muted small">
          Rows
          <select value={pageSize} onChange={(e) => onPageSizeChange(Number(e.target.value))}>
            {[5, 10, 20, 50].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
        <button className="icon-btn" disabled={page <= 0} onClick={() => onPageChange(page - 1)} aria-label="Previous page">
          <Icon name="chevronLeft" />
        </button>
        <span className="small">Page {totalPages === 0 ? 0 : page + 1} of {totalPages}</span>
        <button className="icon-btn" disabled={page + 1 >= totalPages} onClick={() => onPageChange(page + 1)} aria-label="Next page">
          <Icon name="chevronRight" />
        </button>
      </div>
    </div>
  );
}
