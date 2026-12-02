import api from './client';

// product-service ProductController — @RequestMapping("/api/product")

/** Normalise a Spring Data Page (classic PageImpl or the newer PagedModel DTO shape). */
function normalisePage(data) {
  if (Array.isArray(data)) {
    return { items: data, totalElements: data.length, totalPages: 1, pageNo: 0 };
  }
  const meta = data?.page ?? data ?? {};
  return {
    items: Array.isArray(data?.content) ? data.content : [],
    totalElements: meta.totalElements ?? 0,
    totalPages: meta.totalPages ?? 0,
    pageNo: meta.number ?? 0,
  };
}

/** GET /api/product/list?pageNo&pageSize&sortBy&sortDir */
export const listProducts = ({ pageNo = 0, pageSize = 10, sortBy = 'productname', sortDir = 'asc' } = {}) =>
  api
    .get('/api/product/list', { params: { pageNo, pageSize, sortBy, sortDir } })
    .then((r) => normalisePage(r.data));

/** GET /api/product/get?productID= -> Product entity */
export const getProduct = (productID) =>
  api.get('/api/product/get', { params: { productID } }).then((r) => r.data);

/** GET /api/product/listCategory -> string[] */
export const listCategories = () => api.get('/api/product/listCategory').then((r) => (Array.isArray(r.data) ? r.data.filter(Boolean) : []));

/** Map the form to ProductDto field names. */
const toDto = (p) => ({
  productId: p.productId || undefined,
  productName: p.productName,
  productDetails: p.productDetails,
  productDescription: p.productDescription,
  category: p.category,
  price: Number(p.price),
  discountPercentage: p.discountPercentage === '' ? 0 : Number(p.discountPercentage),
});

/**
 * POST /api/product/add  (multipart/form-data)
 *   productJson: ProductDto as a JSON string
 *   images:      1–5 image files (the part is required by the controller)
 */
export const createProduct = (form, files) => {
  const fd = new FormData();
  fd.append('productJson', JSON.stringify(toDto(form)));
  files.forEach((f) => fd.append('images', f));
  return api.post('/api/product/add', fd).then((r) => r.data);
};

/**
 * PUT /api/product/update  (multipart/form-data)
 *   product: ProductDto as an application/json part
 *   images:  required by the controller but ignored by the service, so an empty placeholder is sent
 */
export const updateProduct = (form) => {
  const fd = new FormData();
  fd.append('product', new Blob([JSON.stringify(toDto(form))], { type: 'application/json' }));
  fd.append('images', new Blob([], { type: 'application/octet-stream' }), 'unchanged');
  return api.put('/api/product/update', fd).then((r) => r.data);
};

/** DELETE /api/product/?productID=  (permanent delete) */
export const deleteProduct = (productID) =>
  api.delete('/api/product/', { params: { productID } });
