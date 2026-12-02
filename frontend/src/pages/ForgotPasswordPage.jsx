import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import Alert from '../components/Alert';
import { forgotPassword, resendOtp, resetPassword } from '../api/authApi';
import { getErrorMessage } from '../api/client';
import { EMAIL_RE, validatePassword } from '../utils';

const RESEND_COOLDOWN = 30; // seconds

/**
 * Two steps:
 *  1. Email  -> PUT /api/auth/forget/{email}   (backend emails a 6-digit OTP, valid 5 minutes)
 *  2. OTP + new password -> PUT /api/auth/reset/{email}/{otp}
 *     "Resend code" -> POST /api/auth/otp
 */
export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [form, setForm] = useState({ otp: '', newPassword: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const sendCode = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!EMAIL_RE.test(email)) {
      setErrors({ email: 'Enter a valid email address' });
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      await forgotPassword(email.trim());
      setStep('reset');
      setInfo(`We sent a 6-digit code to ${email.trim()}. It expires in 5 minutes.`);
      setCooldown(RESEND_COOLDOWN);
    } catch (err) {
      setServerError(getErrorMessage(err, 'We could not find an account with that email.'));
    } finally {
      setLoading(false);
    }
  };

  const onResend = async () => {
    setServerError('');
    setInfo('');
    try {
      await resendOtp(email.trim());
      setInfo('A new code is on its way. Check your inbox.');
      setCooldown(RESEND_COOLDOWN);
    } catch (err) {
      setServerError(getErrorMessage(err, 'Could not resend the code.'));
    }
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === 'otp' ? value.replace(/\D/g, '').slice(0, 6) : value });
  };

  const onReset = async (e) => {
    e.preventDefault();
    setServerError('');
    const errs = {};
    if (!/^\d{6}$/.test(form.otp)) errs.otp = 'Enter the 6-digit code';
    const pwErr = validatePassword(form.newPassword);
    if (pwErr) errs.newPassword = pwErr;
    if (form.confirmPassword !== form.newPassword) errs.confirmPassword = 'Passwords do not match';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    try {
      await resetPassword({ email: email.trim(), otp: form.otp, newPassword: form.newPassword });
      navigate('/login', {
        replace: true,
        state: { email: email.trim(), notice: 'Password updated. Sign in with your new password.' },
      });
    } catch (err) {
      setServerError(getErrorMessage(err, 'The code is invalid or has expired.'));
    } finally {
      setLoading(false);
    }
  };

  const footer = <>Remembered it? <Link to="/login">Back to sign in</Link></>;

  if (step === 'email') {
    return (
      <AuthLayout title="Forgot password?" subtitle="Enter your email and we'll send you a reset code" footer={footer}>
        <Alert>{serverError}</Alert>
        <form onSubmit={sendCode} noValidate>
          <FormField id="email" name="email" type="email" label="Email" autoComplete="email"
            value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? 'Sending…' : 'Send reset code'}
          </button>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Reset your password" subtitle="Enter the code from your email and choose a new password" footer={footer}>
      <Alert type="success">{info}</Alert>
      <Alert>{serverError}</Alert>
      <form onSubmit={onReset} noValidate>
        <FormField id="otp" name="otp" label="Verification code" inputMode="numeric" autoComplete="one-time-code"
          className="otp-input" placeholder="••••••" value={form.otp} onChange={onChange} error={errors.otp} />
        <div className="row-between">
          <button type="button" className="link-button" onClick={() => { setStep('email'); setInfo(''); setServerError(''); }}>
            Change email
          </button>
          <button type="button" className="link-button" disabled={cooldown > 0} onClick={onResend}>
            {cooldown > 0 ? `Resend code in ${cooldown}s` : 'Resend code'}
          </button>
        </div>
        <FormField id="newPassword" name="newPassword" type="password" label="New password" autoComplete="new-password"
          value={form.newPassword} onChange={onChange} error={errors.newPassword} />
        <FormField id="confirmPassword" name="confirmPassword" type="password" label="Confirm new password"
          autoComplete="new-password" value={form.confirmPassword} onChange={onChange} error={errors.confirmPassword} />
        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? 'Updating…' : 'Update password'}
        </button>
      </form>
    </AuthLayout>
  );
}
