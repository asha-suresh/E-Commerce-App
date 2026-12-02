import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onAppError, reportError } from '../errorBus';
import Icon from '../components/Icon';

const ToastContext = createContext(null);
let nextId = 1;
const DURATION = { success: 2600, error: 8000 };

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const recent = useRef(new Map());

  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const push = useCallback((type, message, action) => {
    const now = Date.now();
    if (now - (recent.current.get(message) ?? 0) < 2500) return;
    recent.current.set(message, now);
    const id = nextId++;
    setToasts((t) => {
      // Keep at most 2 success messages on screen; errors stay until dismissed or timed out.
      const successes = t.filter((x) => x.type === 'success');
      const drop = type === 'success' && successes.length >= 2 ? successes[0].id : null;
      return [...t.filter((x) => x.id !== drop), { id, type, message, action }].slice(-4);
    });
    setTimeout(() => dismiss(id), DURATION[type]);
  }, [dismiss]);

  useEffect(() => {
    const off = onAppError((msg) => push('error', msg));
    const onWindowError = (e) => reportError(`Something went wrong: ${e.error?.message || e.message || 'Unexpected error'}`);
    const onRejection = (e) => {
      if (e.reason?.isAxiosError) return; // already reported by the API client
      reportError(`Something went wrong: ${e.reason?.message || 'Unexpected error'}`);
    };
    window.addEventListener('error', onWindowError);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      off();
      window.removeEventListener('error', onWindowError);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, [push]);

  const api = useMemo(() => ({
    success: (m, action) => push('success', m, action),
    error: (m) => push('error', m),
  }), [push]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="toast-stack" aria-live="assertive">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`} role={t.type === 'error' ? 'alert' : 'status'}>
            <Icon name={t.type === 'error' ? 'alert' : 'check'} size={18} />
            <span className="toast-msg">{t.message}</span>
            {t.action && <a className="toast-action" href={t.action.href} onClick={() => dismiss(t.id)}>{t.action.label}</a>}
            <button className="toast-close" onClick={() => dismiss(t.id)} aria-label="Dismiss"><Icon name="close" size={16} /></button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
