import { useState } from 'react';
import Modal from '../components/Modal';
import ProductThumb from '../components/ProductThumb';
import { finalPrice, formatDate, formatPrice, productView } from '../utils';

export default function ProductDetailModal({ product, onClose, onEdit }) {
  const p = productView(product);
  const [active, setActive] = useState(0);
  return (
    <Modal
      wide
      title={p.name}
      onClose={onClose}
      footer={<><button className="btn btn-ghost" onClick={onClose}>Close</button><button className="btn btn-primary" onClick={onEdit}>Edit</button></>}
    >
      <div className="detail">
        <div className="detail-media">
          <ProductThumb url={p.images[active]} size={260} alt={p.name} />
          {p.images.length > 1 && (
            <div className="detail-thumbs">
              {p.images.map((url, i) => (
                <button key={url} className={i === active ? 'active' : ''} onClick={() => setActive(i)}>
                  <ProductThumb url={url} size={48} />
                </button>
              ))}
            </div>
          )}
        </div>
        <dl className="detail-list">
          <dt>Category</dt><dd><span className="badge">{p.category || 'Uncategorised'}</span></dd>
          <dt>Price</dt><dd>{formatPrice(p.price)}</dd>
          <dt>Discount</dt><dd>{p.discount ? `${p.discount}% → ${formatPrice(finalPrice(p.price, p.discount))}` : 'None'}</dd>
          <dt>Description</dt><dd>{p.description || '—'}</dd>
          <dt>Details</dt><dd className="pre">{p.details || '—'}</dd>
          <dt>Created</dt><dd>{formatDate(p.createdAt)}</dd>
          <dt>Updated</dt><dd>{formatDate(p.updatedAt)}</dd>
          <dt>ID</dt><dd className="mono small">{p.id}</dd>
        </dl>
      </div>
    </Modal>
  );
}
