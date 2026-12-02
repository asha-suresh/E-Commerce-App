const CURRENCY = import.meta.env.VITE_CURRENCY || 'USD';
const IMAGE_BASE = (import.meta.env.VITE_IMAGE_BASE_URL || '').replace(/\/$/, '');

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function formatPrice(value) {
  if (value == null || Number.isNaN(Number(value))) return '—';
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: CURRENCY }).format(value);
}

export function finalPrice(price, discount) {
  if (price == null) return null;
  return discount ? price * (1 - discount / 100) : price;
}

export function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Image URLs from product-service are file paths (uploads/<uuid>_<name>); prefix them if a base URL is configured. */
export function imageSrc(url) {
  if (!url) return null;
  if (/^https?:\/\//.test(url) || url.startsWith('data:')) return url;
  const file = url.replace(/\\/g, '/').replace(/^\.?\//, '');
  return IMAGE_BASE ? `${IMAGE_BASE}/${file}` : `/${file}`;
}

/** Two-letter avatar text. Accepts null/undefined (users can have no username). */
export function initials(name) {
  return String(name ?? '').trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase()).join('') || '?';
}

/** Product entity uses odd field names (productname, productDesicription); read them in one place. */
const str = (v) => (v == null ? '' : String(v));
const num = (v) => (v == null || v === '' || Number.isNaN(Number(v)) ? null : Number(v));

/** Product entity uses odd field names (productname, productDesicription); read them in one place, defensively. */
export const productView = (p = {}) => ({
  id: p?.productId,
  name: str(p?.productname ?? p?.productName),
  description: str(p?.productDesicription ?? p?.productDescription),
  details: str(p?.productDetails),
  category: str(p?.category),
  price: num(p?.price),
  discount: num(p?.discountPercentage) ?? 0,
  images: Array.isArray(p?.images) ? p.images.map((i) => i?.imageUrl).filter(Boolean) : [],
  createdAt: p?.createdAt,
  updatedAt: p?.updatedAt,
});
