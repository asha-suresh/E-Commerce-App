import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import Icon from '../components/Icon';
import ErrorBoundary from '../components/ErrorBoundary';
import { useAuth } from '../context/AuthContext';
import { initials } from '../utils';

const NAV = [
  { to: '/', label: 'Overview', icon: 'dashboard', end: true },
  { to: '/products', label: 'Products', icon: 'box' },
  { to: '/users', label: 'Users', icon: 'users' },
];

const TITLES = { '/': 'Overview', '/products': 'Products', '/users': 'Users' };

export default function AdminLayout() {
  const { email, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className={`shell ${open ? 'sidebar-open' : ''}`}>
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-dot" />
          ShopEase <span className="brand-sub">Admin</span>
        </div>
        <nav className="sidebar-nav">
          <span className="nav-section">Manage</span>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon name={n.icon} /> {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-user">
          <span className="avatar">{initials(email?.split('@')[0])}</span>
          <div className="sidebar-user-text">
            <span className="small strong">Administrator</span>
            <span className="small muted ellipsis" title={email}>{email}</span>
          </div>
          <button className="icon-btn" onClick={logout} title="Log out" aria-label="Log out"><Icon name="logout" /></button>
        </div>
      </aside>
      <div className="sidebar-scrim" onClick={() => setOpen(false)} />

      <div className="main">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label="Open menu"><Icon name="menu" /></button>
          <h1 className="topbar-title">{TITLES[pathname] ?? 'Admin'}</h1>
        </header>
        <main className="content">
          {/* A crash in one page stays inside this panel; the sidebar and top bar keep working. */}
          <ErrorBoundary resetKey={pathname}>
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
