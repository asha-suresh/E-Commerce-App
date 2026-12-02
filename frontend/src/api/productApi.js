import api from './client';

// product-service ProductController — @RequestMapping("/api/product"), gateway route /api/product/**

function normalisePage(data) {
  if (Array.isArray(data)) return { items: data, totalElements: data.length, totalPages: 1, pageNo: 0 };
  const meta = data?.page ?? data ?? {};
  return {
    items: Array.isArray(data?.content) ? data.content.filter(Boolean) : [],
    totalElements: meta.totalElements ?? 0,
    totalPages: meta.totalPages ?? 0,
    pageNo: meta.number ?? 0,
  };
}

/** GET /api/product/list?pageNo&pageSize&sortBy&sortDir -> Page<Product> (sortBy is a Product entity field) */
export const listProducts = ({ pageNo = 0, pageSize = 12, sortBy = 'createdAt', sortDir = 'desc' } = {}) =>
  api.get('/api/product/list', { params: { pageNo, pageSize, sortBy, sortDir } }).then((r) => normalisePage(r.data));

/** GET /api/product/listCategory -> string[] */
export const listCategories = () =>
  api.get('/api/product/listCategory').then((r) => (Array.isArray(r.data) ? r.data.filter(Boolean) : []));

/** GET /api/product/get?productID= -> Product entity (includes images) */
export const getProduct = (productID, config) =>
  api.get('/api/product/get', { params: { productID }, ...config }).then((r) => r.data);

/** GET /api/product/get/info?productID= -> ProductDto (no images) */
export const getProductInfo = (productID) =>
  api.get('/api/product/get/info', { params: { productID } }).then((r) => r.data);
