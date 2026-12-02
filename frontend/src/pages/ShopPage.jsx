import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import { EmptyState, ErrorState, SkeletonGrid } from '../components/States';
import { listProducts } from '../api/productApi';
import { getErrorMessage } from '../api/client';
import { useAsync, useCategories } from '../hooks';
import { formatPrice, productView } from '../utils';

const PAGE_SIZE = 12;
const FILTER_FETCH = 200; // /api/product/list has no category or search params, so filtered views load this many and filter here
const SORTS = [
  { value: 'createdAt:desc', label: 'Newest' },
  { value: 'price:asc', label: 'Price: low to high' },
  { value: 'price:desc', label: 'Price: high to low' },
  { value: 'productname:asc', label: 'Name: A–Z' },
];

export default function ShopPage() {
  const [params, setParams] = useSearchParams();
  const { categories } = useCategories();
  const category = params.get('category') || '';
  const q = (params.get('q') || '').trim();
  const deals = params.get('deals') === '1';
  const max = Number(params.get('max')) > 0 ? Number(params.get('max')) : null;
  const sort = SORTS.some((s) => s.value === params.get('sort')) ? params.get('sort') : 'createdAt:desc';
  const page = Math.max(0, Number(params.get('page') || 0));
  const filtered = Boolean(category || q || deals || max);
  const [sortBy, sortDir] = sort.split(':');

  const { data, loading, error, reload } = useAsync(
    () => filtered
      ? listProducts({ pageNo: 0, pageSize: FILTER_FETCH, sortBy, sortDir })
      : listProducts({ pageNo: page, pageSize: PAGE_SIZE, sortBy, sortDir }),
    [filtered, filtered ? 0 : page, sortBy, sortDir]
  );

  const view = useMemo(() => {
    const all = (data?.items ?? []).map(productView);
    if (!filtered) return { rows: all, total: data?.totalElements ?? all.length, pages: data?.totalPages ?? 1 };
    const needle = q.toLowerCase();
    const matches = all.filter((p) =>
      (!category || p.category === category) &&
      (!deals || p.discount > 0) &&
      (!max || (p.finalPrice != null && p.finalPrice <= max)) &&
      (!needle || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(needle))
    );
    return {
      rows: matches.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE),
      total: matches.length,
      pages: Math.ceil(matches.length / PAGE_SIZE),
    };
  }, [data, filtered, category, deals, max, q, page]);

  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    if (!('page' in changes)) next.delete('page');
    setParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const title = q ? `Results for “${q}”` : category || (deals ? 'Deals' : max ? `Under ${formatPrice(max).replace(/\.00$/, '')}` : 'All products');

  return (
    <div className="shop-page">
      <nav className="crumbs"><Link to="/">Home</Link><span>/</span><span>{title}</span></nav>
      <div className="shop-head">
        <div>
          <h1>{title}</h1>
          {!loading && !error && <p className="muted">{view.total} {view.total === 1 ? 'product' : 'products'}</p>}
        </div>
        <label className="sort">
          <span className="muted">Sort by</span>
          <select value={sort} onChange={(e) => update({ sort: e.target.value })}>
            {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>
      </div>

      <div className="chips" role="list">
        <button className={`chip ${!category && !deals ? 'active' : ''}`} onClick={() => update({ category: '', deals: '', max: '' })}>All</button>
        <button className={`chip ${deals ? 'active' : ''}`} onClick={() => update({ deals: deals ? '' : '1', category: '' })}>On sale</button>
        {categories.map((c) => (
          <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => update({ category: category === c ? '' : c, deals: '' })}>{c}</button>
        ))}
        {q && <button className="chip chip-clear" onClick={() => update({ q: '' })}>“{q}” ✕</button>}
        {max && <button className="chip chip-clear" onClick={() => update({ max: '' })}>Under {formatPrice(max).replace(/\.00$/, '')} ✕</button>}
      </div>

      {loading ? <SkeletonGrid count={8} />
        : error ? <ErrorState message={getErrorMessage(error, 'Could not load products.')} onRetry={reload} />
        : view.rows.length === 0 ? (
          <EmptyState icon="search" title="No products found" action={{ to: '/shop', label: 'Clear filters' }}>
            Try another category or search term.
          </EmptyState>
        ) : (
          <>
            <div className="product-grid">{view.rows.map((p) => <ProductCard key={p.id} product={p} />)}</div>
            <Pagination page={page} totalPages={view.pages} onChange={(p) => update({ page: String(p) })} />
          </>
        )}
    </div>
  );
}
