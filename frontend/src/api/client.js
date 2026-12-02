import axios from 'axios';
import { reportError } from '../errorBus';

export const TOKEN_KEY = 'auth_token';
export const EMAIL_KEY = 'auth_email';
export const USER_KEY = 'auth_user'; // { userId, username } resolved after login

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  headers: { 'Content-Type': 'application/json' },
});

// Attach the JWT to every request except the public /api/auth/* endpoints.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token && !config.url?.startsWith('/api/auth/')) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const url = error.config?.url || '';
    if (error.response?.status === 401 && !url.startsWith('/api/auth/')) {
      // Token missing or expired: clear the session and send the user to sign in.
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(EMAIL_KEY);
      localStorage.removeItem(USER_KEY);
      if (window.location.pathname !== '/login') window.location.assign('/login');
    } else if (!url.startsWith('/api/auth/') && !error.config?.silent && !axios.isCancel(error)) {
      // Every failed API call pops a notification at the top. Auth forms show their own errors;
      // calls made with { silent: true } handle errors themselves.
      reportError(getErrorMessage(error, 'Request failed.'));
    }
    return Promise.reject(error);
  }
);

/** Turn an axios error into a readable message. */
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  const res = error?.response;
  if (!res) return 'Cannot reach the server. Is the API gateway running?';
  const data = res.data;
  if (typeof data === 'string' && data.trim() && !data.trim().startsWith('<')) return data.trim();
  if (data?.message && !/^(No message available|Internal Server Error)$/i.test(data.message)) return data.message;
  if (data?.detail) return data.detail;
  if (data?.error && typeof data.error === 'string' && res.status !== 500) return data.error;
  if (res.status === 404) return 'Not found.';
  if (res.status === 401 || res.status === 403) return 'Invalid email or password.';
  return fallback;
}

export default api;
