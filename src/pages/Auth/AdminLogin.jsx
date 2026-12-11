import { useState } from 'react';
import { Link } from 'react-router-dom';
import Field from '../../components/Field';
import Button from '../../components/Button';
import { useAuth, SAMPLE_ADMIN_MOBILE, SAMPLE_ADMIN_OTP } from '../../context/AuthContext';
import './Auth.css';

export default function AdminLogin() {
  const { login } = useAuth();
  const [form, setForm] = useState({ mobile: SAMPLE_ADMIN_MOBILE, otp: '' });
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setError('');
    const res = login(form.mobile, form.otp);
    if (!res.ok) setError(res.message || 'Login failed');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="eyebrow">Admin Portal</span>
          <h1>Admin Login</h1>
        </div>
        <form onSubmit={submit}>
          <Field label="Mobile Number" required>
            <input className="input-control" type="tel" inputMode="numeric" pattern="[0-9]*" maxLength={10} value={form.mobile} onChange={(e)=>setForm({...form, mobile: e.target.value.replace(/\D/g, '').slice(0, 10)})} placeholder="10-digit mobile number" required />
          </Field>
          <Field label="OTP" required>
            <input className="input-control" value={form.otp} onChange={(e)=>setForm({...form, otp: e.target.value})} placeholder="Enter OTP" required />
          </Field>
          {error ? <p className="auth-error">{error}</p> : null}
          <Button type="submit">Sign in</Button>
        </form>
        <p className="auth-hint">Demo credentials: mobile {SAMPLE_ADMIN_MOBILE}, OTP {SAMPLE_ADMIN_OTP}</p>
        <p className="auth-back"><Link to="/">Back to website</Link></p>
      </div>
    </div>
  );
}
