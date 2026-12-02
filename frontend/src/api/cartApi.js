import api from './client';

// cart-service CartController — @RequestMapping("/api/cart"), gateway route /api/cart/**

/** GET /api/cart/view/items?userId= -> CartItemsDto[] { productId, productImage, productName, quantity, price } */
export const getCartItems = (userId) =>
  api.get('/api/cart/view/items', { params: { userId } }).then((r) => (Array.isArray(r.data) ? r.data.filter(Boolean) : []));

/** POST /api/cart/{userId}/add/item?productId&quantity -> CartItem entity */
export const addToCart = (userId, productId, quantity = 1) =>
  api.post(`/api/cart/${userId}/add/item`, null, { params: { productId, quantity } }).then((r) => r.data);

/**
 * PUT /api/cart/items?quantity=  body: CartItem entity
 * Needs the cart item's id, which CartItemsDto doesn't return yet; the body field name is an assumption.
 */
export const updateCartItem = (item, quantity) =>
  api.put('/api/cart/items', { cartItemId: item.id, productId: item.productId }, { params: { quantity } }).then((r) => r.data);

/** DELETE /api/cart/items/{cartItemId} -> string */
export const removeCartItem = (cartItemId) => api.delete(`/api/cart/items/${cartItemId}`).then((r) => r.data);
