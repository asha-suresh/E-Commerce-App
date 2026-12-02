export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validatePassword(pw) {
  if (!pw) return 'Password is required';
  if (pw.length < 6) return 'Password must be at least 6 characters';
  return '';
}

const CURRENCY = import.meta.env.VITE_CURRENCY || 'USD';
const IMAGE_BASE = (import.meta.env.VITE_IMAGE_BASE_URL || '').replace(/\/$/, '');

const str = (v) => (v == null ? '' : String(v));
const num = (v) => (v == null || v === '' || Number.isNaN(Number(v)) ? null : Number(v));

export function formatPrice(value) {
  const n = num(value);
  if (n == null) return '—';
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: CURRENCY }).format(n);
}

export function formatDate(value, withTime = false) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString(undefined, {
    day: 'numeric', month: 'short', year: 'numeric', ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  });
}

/** Product image URLs are file paths (uploads/<uuid>_<name>); prefix them when a base URL is configured. */
export function imageSrc(url) {
  if (!url || typeof url !== 'string') return null;
  if (/^https?:\/\//.test(url) || url.startsWith('data:')) return url;
  const file = url.replace(/\\/g, '/').replace(/^\.?\//, '');
  return IMAGE_BASE ? `${IMAGE_BASE}/${file}` : `/${file}`;
}

/** Product entity (productname, productDesicription) and ProductDto (productName, productDescription) in one shape. */
export const productView = (p = {}) => {
  const price = num(p?.price);
  const discount = num(p?.discountPercentage) ?? 0;
  return {
    id: p?.productId,
    name: str(p?.productname ?? p?.productName) || 'Untitled product',
    description: str(p?.productDesicription ?? p?.productDescription),
    details: str(p?.productDetails),
    category: str(p?.category),
    price,
    discount,
    finalPrice: price == null ? null : discount > 0 ? price * (1 - discount / 100) : price,
    images: Array.isArray(p?.images) ? p.images.map((i) => i?.imageUrl).filter(Boolean) : [],
    createdAt: p?.createdAt,
  };
};

/**
 * CartItemsDto / WishListItemDto in one shape. The DTOs have no item id yet, so `id` reads the most likely
 * field names and is null until the backend adds one (then quantity changes and removal switch on).
 */
export const lineView = (i = {}) => ({
  id: i?.cartItemId ?? i?.wishListItemId ?? i?.itemId ?? i?.id ?? null,
  productId: i?.productId,
  name: str(i?.productName) || 'Product',
  image: i?.productImage ?? null,
  quantity: num(i?.quantity) ?? 1,
  price: num(i?.price) ?? 0, // assumed to be the unit price
});

/** Order is returned as an entity; these are the field names assumed, with fallbacks. */
export const orderView = (o = {}) => {
  const items = (o?.orderItems ?? o?.items ?? []);
  const lines = Array.isArray(items) ? items.filter(Boolean).map((it) => ({
    name: str(it?.productName ?? it?.name) || 'Item',
    quantity: num(it?.quantity) ?? 1,
    price: num(it?.price ?? it?.unitPrice) ?? 0,
    image: it?.productImage ?? null,
  })) : [];
  const computed = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  return {
    id: o?.orderId ?? o?.id,
    status: str(o?.status ?? o?.orderStatus) || 'PENDING',
    total: num(o?.totalAmount ?? o?.totalPrice ?? o?.amount ?? o?.total) ?? computed,
    date: o?.createdAt ?? o?.orderDate ?? o?.orderdDate ?? o?.time,
    lines,
  };
};

export const STATUS_TONE = {
  PENDING: 'amber', PAYMENT_PENDING: 'amber', PROCESSING: 'blue', SUCCESS: 'green', PAID: 'green',
  SHIPPED: 'blue', OUT_FOR_DELIVERY: 'blue', DELIVERED: 'green', CANCELLED: 'red', FAILED: 'red',
  REFUND_PENDING: 'amber', REFUNDED: 'grey', RETURN_INITIATED: 'amber', RETURN_COMPLETED: 'grey', RETURN_PAYMENT_INITIATED: 'amber',
};

export const statusLabel = (s) => str(s).toLowerCase().replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
