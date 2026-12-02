import { useEffect, useMemo, useState } from 'react';
import Modal from '../components/Modal';
import Field from '../components/Field';
import Icon from '../components/Icon';
import { createProduct, updateProduct } from '../api/productApi';
import { getErrorMessage } from '../api/client';
import { finalPrice, formatPrice, productView } from '../utils';

const MAX_IMAGES = 5;
const EMPTY = { productName: '', category: '', price: '', discountPercentage: '0', productDescription: '', productDetails: '' };

export default function ProductFormModal({ product, categories, onClose, onSaved }) {
  const isEdit = Boolean(product);
  const [form, setForm] = useState(() => {
    if (!product) return EMPTY;
    const p = productView(product);
    return {
      productId: p.id,
      productName: p.name,
      category: p.category,
      price: p.price ?? '',
      discountPercentage: p.discount ?? 0,
      productDescription: p.description,
      productDetails: p.details,
    };
  });
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  const previews = useMemo(() => files.map((f) => ({ file: f, url: URL.createObjectURL(f) })), [files]);
  useEffect(() => () => previews.forEach((p) => URL.revokeObjectURL(p.url)), [previews]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addFiles = (list) => {
    const images = Array.from(list).filter((f) => f.type.startsWith('image/'));
    setFiles((cur) => [...cur, ...images].slice(0, MAX_IMAGES));
    setErrors((e) => ({ ...e, images: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.productName.trim()) e.productName = 'Name is required';
    if (!form.category.trim()) e.category = 'Category is required';
    if (form.price === '' || Number(form.price) < 0 || Number.isNaN(Number(form.price))) e.price = 'Enter a price of 0 or more';
    const d = Number(form.discountPercentage || 0);
    if (Number.isNaN(d) || d < 0 || d > 100) e.discountPercentage = 'Between 0 and 100';
    if (!form.productDescription.trim()) e.productDescription = 'Description is required';
    if (!isEdit && files.length === 0) e.images = 'Add at least one image';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;
    setSaving(true);
    try {
      const payload = { ...form, productName: form.productName.trim(), category: form.category.trim() };
      const saved = isEdit ? await updateProduct(payload) : await createProduct(payload, files);
      onSaved(saved, isEdit);
      onClose();
    } catch (err) {
      setServerError(getErrorMessage(err, isEdit ? 'Could not update the product.' : 'Could not create the product.'));
    } finally {
      setSaving(false);
    }
  };

  const net = finalPrice(Number(form.price) || 0, Number(form.discountPercentage) || 0);

  return (
    <Modal
      wide
      title={isEdit ? 'Edit product' : 'Add product'}
      onClose={onClose}
      footer={
        <>
          <button className="btn btn-ghost" type="button" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" type="submit" form="product-form" disabled={saving}>
            {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Create product'}
          </button>
        </>
      }
    >
      <form id="product-form" onSubmit={onSubmit} noValidate>
        {serverError && <div className="alert alert-error">{serverError}</div>}
        <div className="form-grid">
          <Field id="productName" name="productName" label="Product name" value={form.productName} onChange={onChange} error={errors.productName} />
          <Field id="category" name="category" label="Category" list="category-options" value={form.category} onChange={onChange}
            error={errors.category} hint="Pick an existing one or type a new category" />
          <datalist id="category-options">{categories.map((c) => <option key={c} value={c} />)}</datalist>
          <Field id="price" name="price" label="Price" type="number" min="0" step="0.01" value={form.price} onChange={onChange} error={errors.price} />
          <Field id="discountPercentage" name="discountPercentage" label="Discount %" type="number" min="0" max="100" step="0.1"
            value={form.discountPercentage} onChange={onChange} error={errors.discountPercentage}
            hint={form.price !== '' ? `Customer pays ${formatPrice(net)}` : undefined} />
        </div>
        <Field id="productDescription" name="productDescription" as="textarea" rows={3} label="Description"
          value={form.productDescription} onChange={onChange} error={errors.productDescription} />
        <Field id="productDetails" name="productDetails" as="textarea" rows={3} label="Details"
          hint="Specs, materials, dimensions…" value={form.productDetails} onChange={onChange} />

        {isEdit ? (
          <p className="note">Images can't be changed here: the update endpoint in product-service only saves the text fields.</p>
        ) : (
          <Field label={`Images (${files.length}/${MAX_IMAGES})`} error={errors.images}>
            <label
              className={`dropzone ${files.length >= MAX_IMAGES ? 'disabled' : ''}`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}
            >
              <input type="file" accept="image/*" multiple hidden disabled={files.length >= MAX_IMAGES}
                onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }} />
              <Icon name="image" size={22} />
              <span>Drop images here or <u>browse</u></span>
              <span className="muted small">Up to {MAX_IMAGES} images</span>
            </label>
            {previews.length > 0 && (
              <div className="preview-grid">
                {previews.map((p, i) => (
                  <div className="preview" key={p.url}>
                    <img src={p.url} alt={p.file.name} />
                    <button type="button" className="preview-remove" aria-label="Remove image"
                      onClick={() => setFiles((cur) => cur.filter((_, idx) => idx !== i))}>
                      <Icon name="close" size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Field>
        )}
      </form>
    </Modal>
  );
}
