import { useState } from 'react';
import Modal from '../components/Modal';
import Field from '../components/Field';
import { updateUser } from '../api/userApi';
import { registerUser } from '../api/authApi';
import { getErrorMessage } from '../api/client';
import { EMAIL_RE } from '../utils';

const INT_MAX = 2147483647; // phoneNumber is a Java int in user-service

/** Create mode uses /api/auth/register (so the password is hashed); edit mode uses /api/user/update/{id}. */
export default function UserFormModal({ user, onClose, onSaved }) {
  const isEdit = Boolean(user);
  const [form, setForm] = useState(() => isEdit ? {
    username: user.username ?? '',
    email: user.email ?? '',
    address: user.address ?? '',
    gender: user.gender ?? '',
    dateOfBirth: user.dateOfBirth ?? '',
    phoneNumber: user.phoneNumber ? String(user.phoneNumber) : '',
  } : { username: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.username.trim()) e.username = 'Name is required';
    if (!isEdit) {
      if (!EMAIL_RE.test(form.email)) e.email = 'Enter a valid email';
      if (!form.password || form.password.length < 6) e.password = 'At least 6 characters';
    } else if (form.phoneNumber) {
      if (!/^\d+$/.test(form.phoneNumber)) e.phoneNumber = 'Digits only';
      else if (Number(form.phoneNumber) > INT_MAX) e.phoneNumber = 'Too long for the backend (max 2147483647)';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;
    setSaving(true);
    try {
      if (isEdit) {
        await updateUser(user.userId, {
          username: form.username.trim(),
          email: user.email,
          address: form.address.trim(),
          gender: form.gender,
          dateOfBirth: form.dateOfBirth,
          phoneNumber: form.phoneNumber ? Number(form.phoneNumber) : 0,
        });
      } else {
        await registerUser({ username: form.username.trim(), email: form.email.trim(), password: form.password });
      }
      onSaved(isEdit);
      onClose();
    } catch (err) {
      const msg = getErrorMessage(err, '');
      setServerError(msg || (isEdit ? 'Could not update the user.' : 'Could not create the user. The email may already be registered.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={isEdit ? 'Edit user' : 'Add user'}
      onClose={onClose}
      footer={
        <>
          <button className="btn btn-ghost" type="button" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" type="submit" form="user-form" disabled={saving}>
            {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Create user'}
          </button>
        </>
      }
    >
      <form id="user-form" onSubmit={onSubmit} noValidate>
        {serverError && <div className="alert alert-error">{serverError}</div>}
        <Field id="username" name="username" label="Full name" value={form.username} onChange={onChange} error={errors.username} />
        {isEdit ? (
          <>
            <Field id="email" label="Email" value={form.email} disabled hint="Email can't be changed through the update endpoint" />
            <div className="form-grid">
              <Field id="phoneNumber" name="phoneNumber" label="Phone" inputMode="numeric" value={form.phoneNumber} onChange={onChange} error={errors.phoneNumber} />
              <Field label="Gender">
                <select id="gender" name="gender" value={form.gender} onChange={onChange}>
                  <option value="">Not set</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </Field>
              <Field id="dateOfBirth" name="dateOfBirth" label="Date of birth" type="date" value={form.dateOfBirth} onChange={onChange} />
            </div>
            <Field id="address" name="address" as="textarea" rows={2} label="Address" value={form.address} onChange={onChange} />
          </>
        ) : (
          <>
            <Field id="email" name="email" type="email" label="Email" value={form.email} onChange={onChange} error={errors.email} />
            <Field id="password" name="password" type="password" label="Temporary password" autoComplete="new-password"
              value={form.password} onChange={onChange} error={errors.password} hint="Share it with the user; they can reset it via Forgot password" />
          </>
        )}
      </form>
    </Modal>
  );
}
