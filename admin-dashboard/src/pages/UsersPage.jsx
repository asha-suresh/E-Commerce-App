import { Fragment, useCallback, useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon';
import Pagination from '../components/Pagination';
import ConfirmDialog from '../components/ConfirmDialog';
import Modal from '../components/Modal';
import { Empty, ErrorState, Loading } from '../components/States';
import UserFormModal from './UserFormModal';
import { deleteUser, listUsers } from '../api/userApi';
import { getErrorMessage } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatDate, initials } from '../utils';

function UserDetail({ user, onClose, onEdit }) {
  const rows = [
    ['Email', user.email], ['Phone', user.phoneNumber || '—'], ['Gender', user.gender || '—'],
    ['Date of birth', formatDate(user.dateOfBirth)], ['Address', user.address || '—'],
    ['Role', (user.role || '').replace('ROLE_', '') || '—'], ['ID', <span className="mono small">{user.userId}</span>],
  ];
  return (
    <Modal title={user.username || user.email} onClose={onClose}
      footer={<><button className="btn btn-ghost" onClick={onClose}>Close</button><button className="btn btn-primary" onClick={onEdit}>Edit</button></>}>
      <div className="user-head"><span className="avatar avatar-lg">{initials(user.username)}</span></div>
      <dl className="detail-list">{rows.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}</dl>
    </Modal>
  );
}

export default function UsersPage() {
  const toast = useToast();
  const { email: myEmail } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [gender, setGender] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [modal, setModal] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setUsers(await listUsers());
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load users.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  // /api/user/list returns everyone at once, so search and paging happen here.
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users
      .filter((u) => !gender || (u.gender || '').toLowerCase() === gender)
      .filter((u) => !q || [u.username, u.email, String(u.phoneNumber || '')].some((v) => (v || '').toLowerCase().includes(q)))
      .sort((a, b) => (a.username || '').localeCompare(b.username || ''));
  }, [users, search, gender]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const safePage = Math.min(page, Math.max(0, totalPages - 1));
  const rows = filtered.slice(safePage * pageSize, (safePage + 1) * pageSize);

  const onDelete = async (u) => {
    try {
      await deleteUser(u.userId);
      toast.success(`Deleted ${u.username || u.email}`);
      setUsers((cur) => cur.filter((x) => x.userId !== u.userId));
    } catch (err) {
      throw err; // already shown at the top by the API client; keeps the dialog open
    }
  };

  return (
    <div className="stack">
      <div className="toolbar">
        <div className="search">
          <Icon name="search" />
          <input placeholder="Search name, email or phone…" value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }} />
        </div>
        <select value={gender} onChange={(e) => { setGender(e.target.value); setPage(0); }}>
          <option value="">All genders</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <button className="btn btn-primary push-right" onClick={() => setModal({ type: 'create' })}>
          <Icon name="plus" /> Add user
        </button>
      </div>

      <section className="card card-flush">
        {loading ? <Loading /> : error ? <ErrorState message={error} onRetry={load} /> : rows.length === 0 ? (
          <Empty title={users.length ? 'No users match' : 'No users yet'}>{users.length ? 'Try a different search.' : ''}</Empty>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>User</th><th>Phone</th><th>Gender</th><th>Date of birth</th><th>Role</th><th className="actions-col" aria-label="Actions" /></tr>
              </thead>
              <tbody>
                {rows.map((u) => (
                  <tr key={u.userId}>
                    <td>
                      <div className="cell-product">
                        <span className="avatar">{initials(u.username)}</span>
                        <div>
                          <button className="link-btn strong" onClick={() => setModal({ type: 'view', user: u })}>
                            {u.username || '—'} {u.email === myEmail && <span className="badge badge-blue">You</span>}
                          </button>
                          <span className="muted small block">{u.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>{u.phoneNumber || <span className="muted">—</span>}</td>
                    <td>{u.gender || <span className="muted">—</span>}</td>
                    <td className="muted">{formatDate(u.dateOfBirth)}</td>
                    <td><span className="badge">{(u.role || 'ROLE_USER').replace('ROLE_', '')}</span></td>
                    <td className="actions">
                      <button className="icon-btn" title="View" onClick={() => setModal({ type: 'view', user: u })}><Icon name="eye" /></button>
                      <button className="icon-btn" title="Edit" onClick={() => setModal({ type: 'edit', user: u })}><Icon name="edit" /></button>
                      <button className="icon-btn danger" title={u.email === myEmail ? "You can't delete yourself" : 'Delete'}
                        disabled={u.email === myEmail} onClick={() => setModal({ type: 'delete', user: u })}><Icon name="trash" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {!error && !loading && (
          <Pagination page={safePage} totalPages={totalPages} totalItems={filtered.length} pageSize={pageSize}
            onPageChange={setPage} onPageSizeChange={(n) => { setPageSize(n); setPage(0); }} />
        )}
      </section>

      {(modal?.type === 'create' || modal?.type === 'edit') && (
        <UserFormModal user={modal.user} onClose={() => setModal(null)}
          onSaved={(isEdit) => { toast.success(isEdit ? 'User updated' : 'User created'); load(); }} />
      )}
      {modal?.type === 'view' && (
        <UserDetail user={modal.user} onClose={() => setModal(null)} onEdit={() => setModal({ type: 'edit', user: modal.user })} />
      )}
      {modal?.type === 'delete' && (
        <ConfirmDialog title="Delete user?"
          message={`${modal.user.username || modal.user.email} (${modal.user.email}) will be permanently removed.`}
          onConfirm={() => onDelete(modal.user)} onClose={() => setModal(null)} />
      )}
    </div>
  );
}
