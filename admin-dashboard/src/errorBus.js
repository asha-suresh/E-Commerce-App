// Tiny pub/sub so non-React code (axios interceptors, window listeners, ErrorBoundary) can show notifications.
// Messages sent before anyone is listening (e.g. a crash on the very first render) are held and delivered on subscribe.
const listeners = new Set();
const pending = [];

export function onAppError(fn) {
  listeners.add(fn);
  pending.splice(0).forEach((msg) => fn(msg));
  return () => listeners.delete(fn);
}

export function reportError(message) {
  if (listeners.size === 0) pending.push(message);
  else listeners.forEach((fn) => fn(message));
}
