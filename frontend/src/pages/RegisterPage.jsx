import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import Alert from '../components/Alert';
import { register } from '../api/authApi';
import { getErrorMessage } from '../api/client';
import { EMAIL_RE, validatePassword } from '../utils';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const errs = {};
    if (form.username.trim().length < 3) errs.username = 'Name must be at least 3 characters';
    if (!EMAIL_RE.test(form.email)) errs.email = 'Enter a valid email address';
    const pwErr = validatePassword(form.password);
    if (pwErr) errs.password = pwErr;
    if (form.confirmPassword !== form.password) errs.confirmPassword = 'Passwords do not match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;
    setLoading(true);
    try {
      await register({ username: form.username.trim(), email: form.email.trim(), password: form.password });
      navigate('/login', {
        replace: true,
        state: { email: form.email.trim(), notice: 'Account created! Please sign in.' },
      });
    } catch (err) {
      // Backend throws RuntimeException("email already exist") for duplicates; Spring returns it as 500.
      const msg = getErrorMessage(err, '');
      setServerError(
        msg && !/internal server error/i.test(msg)
          ? msg
          : 'Could not create the account. This email may already be registered.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="It only takes a minute"
      footer={<>Already have an account? <Link to="/login">Sign in</Link></>}
    >
      <Alert>{serverError}</Alert>
      <form onSubmit={onSubmit} noValidate>
        <FormField id="username" name="username" label="Full name" autoComplete="name"
          value={form.username} onChange={onChange} error={errors.username} />
        <FormField id="email" name="email" type="email" label="Email" autoComplete="email"
          value={form.email} onChange={onChange} error={errors.email} />
        <FormField id="password" name="password" type="password" label="Password" autoComplete="new-password"
          value={form.password} onChange={onChange} error={errors.password} />
        <FormField id="confirmPassword" name="confirmPassword" type="password" label="Confirm password"
          autoComplete="new-password" value={form.confirmPassword} onChange={onChange} error={errors.confirmPassword} />
        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthLayout>
  );
}
