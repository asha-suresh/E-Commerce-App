import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onAppError, reportError } from '../errorBus';
import Icon from '../components/Icon';

const ToastContext = createContext(null);
let nextId = 1;
const DURATION = { success: 4000, error: 8000 };

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const recent = useRef(new Map()); // message -> time, to avoid stacking the same error twice

  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const push = useCallback((type, message) => {
    const now = Date.now();
    if (now - (recent.current.get(message) ?? 0) < 3000) return;
    recent.current.set(message, now);
    const id = nextId++;
    setToasts((t) => [...t.slice(-3), { id, type, message }]);
    setTimeout(() => dismiss(id), DURATION[type]);
  }, [dismiss]);

  // Errors from axios and from anywhere outside React rendering.
  useEffect(() => {
    const off = onAppError((msg) => push('error', msg));
    // Same wording as ErrorBoundary so the duplicate-message check drops the second copy.
    const onWindowError = (e) => reportError(`Something went wrong: ${e.error?.message || e.message || 'Unexpected error'}`);
    const onRejection = (e) => {
      // Failed API calls are already reported by the axios interceptor.
      if (e.reason?.isAxiosError) return;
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

  const api = useMemo(() => ({ success: (m) => push('success', m), error: (m) => push('error', m) }), [push]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="toast-stack" aria-live="assertive">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`} role={t.type === 'error' ? 'alert' : 'status'}>
            <span className="toast-msg">{t.message}</span>
            <button className="toast-close" onClick={() => dismiss(t.id)} aria-label="Dismiss"><Icon name="close" size={16} /></button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
