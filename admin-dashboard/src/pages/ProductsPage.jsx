import { useCallback, useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon';
import Pagination from '../components/Pagination';
import ProductThumb from '../components/ProductThumb';
import ConfirmDialog from '../components/ConfirmDialog';
import { Empty, ErrorState, Loading } from '../components/States';
import ProductFormModal from './ProductFormModal';
import ProductDetailModal from './ProductDetailModal';
import { deleteProduct, listCategories, listProducts } from '../api/productApi';
import { getErrorMessage } from '../api/client';
import { useToast } from '../context/ToastContext';
import { finalPrice, formatDate, formatPrice, productView } from '../utils';

// sortBy values must be Product entity field names.
const SORTS = [
  { value: 'productname:asc', label: 'Name A–Z' },
  { value: 'productname:desc', label: 'Name Z–A' },
  { value: 'price:asc', label: 'Price low–high' },
  { value: 'price:desc', label: 'Price high–low' },
  { value: 'createdAt:desc', label: 'Newest first' },
  { value: 'createdAt:asc', label: 'Oldest first' },
  { value: 'category:asc', label: 'Category' },
];

export default function ProductsPage() {
  const toast = useToast();
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [sort, setSort] = useState('createdAt:desc');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [data, setData] = useState({ items: [], totalElements: 0, totalPages: 0 });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(null); // { type: 'create'|'edit'|'view'|'delete', product? }

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    const [sortBy, sortDir] = sort.split(':');
    try {
      setData(await listProducts({ pageNo: page, pageSize, sortBy, sortDir }));
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load products.'));
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, sort]);

  const loadCategories = useCallback(() => {
    listCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { loadCategories(); }, [loadCategories]);

  // The list endpoint has no search/filter parameters, so these filter the current page.
  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.items.map(productView).filter((p) =>
      (!category || p.category === category) &&
      (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
    );
  }, [data.items, search, category]);

  const rawById = useMemo(() => Object.fromEntries(data.items.map((p) => [p.productId, p])), [data.items]);

  const onSaved = (_saved, isEdit) => {
    toast.success(isEdit ? 'Product updated' : 'Product created');
    load();
    loadCategories();
  };

  const onDelete = async (p) => {
    try {
      await deleteProduct(p.id);
      toast.success(`Deleted “${p.name}”`);
      if (rows.length === 1 && page > 0) setPage(page - 1); else load();
    } catch (err) {
      throw err; // already shown at the top by the API client; keeps the dialog open
    }
  };

  return (
    <div className="stack">
      <div className="toolbar">
        <div className="search">
          <Icon name="search" />
          <input placeholder="Search this page…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(0); }}>
          {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        <button className="btn btn-primary push-right" onClick={() => setModal({ type: 'create' })}>
          <Icon name="plus" /> Add product
        </button>
      </div>

      <section className="card card-flush">
        {loading ? <Loading /> : error ? <ErrorState message={error} onRetry={load} /> : rows.length === 0 ? (
          <Empty title={data.items.length ? 'No matches on this page' : 'No products yet'}>
            {data.items.length ? 'Try a different search or category.' : 'Add your first product to get started.'}
          </Empty>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th><th>Category</th><th className="num">Price</th><th className="num">Discount</th>
                  <th>Created</th><th className="actions-col" aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="cell-product">
                        <ProductThumb url={p.images[0]} alt={p.name} />
                        <div>
                          <button className="link-btn strong" onClick={() => setModal({ type: 'view', product: rawById[p.id] })}>{p.name}</button>
                          <span className="muted small ellipsis block">{p.description}</span>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge">{p.category || '—'}</span></td>
                    <td className="num">
                      {formatPrice(finalPrice(p.price, p.discount))}
                      {p.discount > 0 && <span className="strike small block">{formatPrice(p.price)}</span>}
                    </td>
                    <td className="num">{p.discount ? <span className="badge badge-green">{p.discount}%</span> : '—'}</td>
                    <td className="muted">{formatDate(p.createdAt)}</td>
                    <td className="actions">
                      <button className="icon-btn" title="View" onClick={() => setModal({ type: 'view', product: rawById[p.id] })}><Icon name="eye" /></button>
                      <button className="icon-btn" title="Edit" onClick={() => setModal({ type: 'edit', product: rawById[p.id] })}><Icon name="edit" /></button>
                      <button className="icon-btn danger" title="Delete" onClick={() => setModal({ type: 'delete', product: p })}><Icon name="trash" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {!error && (
          <Pagination
            page={page} totalPages={data.totalPages} totalItems={data.totalElements} pageSize={pageSize}
            onPageChange={setPage} onPageSizeChange={(n) => { setPageSize(n); setPage(0); }}
          />
        )}
      </section>

      {(modal?.type === 'create' || modal?.type === 'edit') && (
        <ProductFormModal product={modal.product} categories={categories} onClose={() => setModal(null)} onSaved={onSaved} />
      )}
      {modal?.type === 'view' && (
        <ProductDetailModal product={modal.product} onClose={() => setModal(null)}
          onEdit={() => setModal({ type: 'edit', product: modal.product })} />
      )}
      {modal?.type === 'delete' && (
        <ConfirmDialog
          title="Delete product?"
          message={`“${modal.product.name}” will be permanently removed. This can't be undone.`}
          onConfirm={() => onDelete(modal.product)}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
