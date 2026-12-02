import api from './client';

// order-service OrderController. NOTE: it's annotated @RestController("/api/order"), which names the bean but
// does NOT set a path, so these /api/order/... URLs only work after adding @RequestMapping("/api/order").

/** GET /api/order/list?userId= -> Order[] (entity) */
export const listOrders = (userId) =>
  api.get('/api/order/list', { params: { userId }, silent: true }).then((r) => (Array.isArray(r.data) ? r.data.filter(Boolean) : []));

/** GET /api/order/view/order?orderId= -> Order (entity) */
export const getOrder = (orderId) => api.get('/api/order/view/order', { params: { orderId } }).then((r) => r.data);
