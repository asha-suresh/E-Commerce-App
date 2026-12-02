import axios from 'axios';
import { reportError } from '../errorBus';

export const TOKEN_KEY = 'admin_token';
export const EMAIL_KEY = 'admin_email';

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || '' });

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
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(EMAIL_KEY);
      if (window.location.pathname !== '/login') window.location.assign('/login');
    } else if (!url.startsWith('/api/auth/') && !axios.isCancel(error)) {
      // Every failed API call pops a notification at the top. The login form shows its own errors.
      const method = (error.config?.method || 'get').toUpperCase();
      const status = error.response?.status;
      reportError(`${getErrorMessage(error, 'Request failed.')}${status ? ` (${method} ${url} · ${status})` : ''}`);
    }
    return Promise.reject(error);
  }
);

export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  const res = error?.response;
  if (!res) return 'Cannot reach the server. Is the API gateway running?';
  const data = res.data;
  if (typeof data === 'string' && data.trim() && !data.trim().startsWith('<')) return data.trim();
  if (data?.message && !/^(No message available|Internal Server Error)$/i.test(data.message)) return data.message;
  if (data?.detail) return data.detail;
  if (res.status === 403) return 'You are not allowed to do that.';
  return fallback;
}

export default api;
