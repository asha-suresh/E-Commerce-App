import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductThumb from '../components/ProductThumb';
import { ErrorState, Loading } from '../components/States';
import { listCategories, listProducts } from '../api/productApi';
import { listUsers } from '../api/userApi';
import { getErrorMessage } from '../api/client';
import { formatPrice, initials, productView } from '../utils';

function StatCard({ icon, label, value, to }) {
  return (
    <Link to={to} className="stat-card">
      <span className="stat-icon"><Icon name={icon} size={20} /></span>
      <div>
        <span className="stat-value">{value ?? '—'}</span>
        <span className="stat-label">{label}</span>
      </div>
    </Link>
  );
}

export default function OverviewPage() {
  const [state, setState] = useState({ loading: true });

  const load = useCallback(async () => {
    setState({ loading: true });
    // Load each source independently so one failing service doesn't blank the whole page.
    const [products, users, categories] = await Promise.allSettled([
      listProducts({ pageNo: 0, pageSize: 5, sortBy: 'createdAt', sortDir: 'desc' }),
      listUsers(),
      listCategories(),
    ]);
    setState({
      loading: false,
      products: products.status === 'fulfilled' ? products.value : null,
      productsError: products.status === 'rejected' ? getErrorMessage(products.reason, 'Could not load products.') : '',
      users: users.status === 'fulfilled' ? users.value : null,
      usersError: users.status === 'rejected' ? getErrorMessage(users.reason, 'Could not load users.') : '',
      categories: categories.status === 'fulfilled' ? categories.value : null,
    });
  }, []);

  useEffect(() => { load(); }, [load]);

  if (state.loading) return <Loading />;
  const { products, users, categories } = state;
  const recentUsers = (users ?? []).slice(-5).reverse();

  return (
    <div className="stack">
      <div className="stats-grid">
        <StatCard icon="box" label="Products" value={products?.totalElements} to="/products" />
        <StatCard icon="users" label="Registered users" value={users?.length} to="/users" />
        <StatCard icon="tag" label="Categories" value={categories?.length} to="/products" />
      </div>

      <div className="two-col">
        <section className="card">
          <header className="card-header">
            <h2>Latest products</h2>
            <Link to="/products" className="link small">View all</Link>
          </header>
          {state.productsError ? <ErrorState message={state.productsError} onRetry={load} /> : (
            <ul className="mini-list">
              {(products?.items ?? []).map((raw) => {
                const p = productView(raw);
                return (
                  <li key={p.id}>
                    <ProductThumb url={p.images[0]} size={38} alt={p.name} />
                    <div className="mini-main">
                      <span className="strong ellipsis">{p.name}</span>
                      <span className="muted small">{p.category || 'Uncategorised'}</span>
                    </div>
                    <span className="strong">{formatPrice(p.price)}</span>
                  </li>
                );
              })}
              {products?.items?.length === 0 && <li className="muted">No products yet.</li>}
            </ul>
          )}
        </section>

        <section className="card">
          <header className="card-header">
            <h2>Recent users</h2>
            <Link to="/users" className="link small">View all</Link>
          </header>
          {state.usersError ? <ErrorState message={state.usersError} onRetry={load} /> : (
            <ul className="mini-list">
              {recentUsers.map((u) => (
                <li key={u.userId}>
                  <span className="avatar">{initials(u.username)}</span>
                  <div className="mini-main">
                    <span className="strong ellipsis">{u.username || '—'}</span>
                    <span className="muted small ellipsis">{u.email}</span>
                  </div>
                  <span className="badge">{(u.role || 'ROLE_USER').replace('ROLE_', '')}</span>
                </li>
              ))}
              {recentUsers.length === 0 && <li className="muted">No users yet.</li>}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
