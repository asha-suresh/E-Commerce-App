import api from './client';

// cart-service WishListController — @RequestMapping("/api/wishlist"), gateway route /api/wishlist/**

/** GET /api/wishlist/get/wishlistitems?userId= -> WishListItemDto[] { productId, productImage, productName, quantity, price } */
export const getWishlist = (userId) =>
  api.get('/api/wishlist/get/wishlistitems', { params: { userId } }).then((r) => (Array.isArray(r.data) ? r.data.filter(Boolean) : []));

/**
 * POST /api/wishlist/{userId}/items?quantity=  body: WishListItem entity
 * The body is an entity, so { productId } is an assumption about its field name.
 */
export const addToWishlist = (userId, productId, quantity = 1) =>
  api.post(`/api/wishlist/${userId}/items`, { productId }, { params: { quantity } }).then((r) => r.data);

/** DELETE /api/wishlist/items/{wishListItemId} -> string (needs an item id the DTO doesn't return yet) */
export const removeWishlistItem = (wishListItemId) =>
  api.delete(`/api/wishlist/items/${wishListItemId}`).then((r) => r.data);
