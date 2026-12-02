import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import * as authApi from '../api/authApi';
import { findUserByEmail } from '../api/userApi';
import { EMAIL_KEY, TOKEN_KEY, USER_KEY } from '../api/client';

const AuthContext = createContext(null);
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function decode(token) {
  try {
    return JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
  } catch {
    return null;
  }
}

/** If the backend ever puts the user id in the JWT, use it and skip the lookup. */
function userIdFromToken(token) {
  const c = decode(token) || {};
  const id = c.userId ?? c.user_id ?? c.id ?? c.uid ?? (UUID_RE.test(c.sub || '') ? c.sub : null);
  return id && UUID_RE.test(String(id)) ? String(id) : null;
}

function isTokenExpired(token) {
  const p = decode(token);
  if (!p) return true;
  return p.exp ? p.exp * 1000 < Date.now() : false;
}

function clearStorage() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(EMAIL_KEY);
  localStorage.removeItem(USER_KEY);
}

function loadInitialSession() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token || isTokenExpired(token)) {
    clearStorage();
    return { token: null, email: null, user: null };
  }
  let user = null;
  try { user = JSON.parse(localStorage.getItem(USER_KEY)); } catch { /* ignore */ }
  return { token, email: localStorage.getItem(EMAIL_KEY), user };
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadInitialSession);
  const pending = useRef(null);

  /** Returns the signed-in user's id, resolving and caching it on first use. */
  const ensureUserId = useCallback(async () => {
    if (!session.token) throw new Error('Please sign in first.');
    if (session.user?.userId) return session.user.userId;
    const fromToken = userIdFromToken(session.token);
    if (fromToken) {
      const user = { userId: fromToken, username: decode(session.token)?.name ?? null };
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      setSession((s) => ({ ...s, user }));
      return fromToken;
    }
    if (!pending.current) {
      pending.current = findUserByEmail(session.email)
        .then((u) => {
          if (!u?.userId) throw new Error('Could not find your account details. Please sign in again.');
          const user = { userId: u.userId, username: u.username ?? null };
          localStorage.setItem(USER_KEY, JSON.stringify(user));
          setSession((s) => ({ ...s, user }));
          return u.userId;
        })
        .finally(() => { pending.current = null; });
    }
    return pending.current;
  }, [session.token, session.email, session.user]);

  // Resolve the user once after sign-in so the header can greet them by name.
  useEffect(() => {
    if (session.token && !session.user) ensureUserId().catch(() => {});
  }, [session.token, session.user, ensureUserId]);

  const login = useCallback(async (email, password) => {
    const { token, email: userEmail } = await authApi.login(email, password);
    clearStorage();
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(EMAIL_KEY, userEmail);
    setSession({ token, email: userEmail, user: null });
  }, []);

  const logout = useCallback(() => {
    clearStorage();
    setSession({ token: null, email: null, user: null });
  }, []);

  const value = useMemo(() => ({
    token: session.token,
    email: session.email,
    userId: session.user?.userId ?? null,
    username: session.user?.username ?? null,
    isAuthenticated: Boolean(session.token),
    login,
    logout,
    ensureUserId,
  }), [session, login, logout, ensureUserId]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
