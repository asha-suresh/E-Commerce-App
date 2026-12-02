import api from './client';

// payment-service PaymentController — @RequestMapping("/api/payment-service/"), gateway route /api/payment-service/**

/** POST /api/payment-service/checkout?userId= -> StripeResponse { sessionUrl, sessionId, status, message } */
export const startCheckout = (userId) =>
  api.post('/api/payment-service/checkout', null, { params: { userId } }).then((r) => r.data);
