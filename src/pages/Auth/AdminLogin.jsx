import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Field from '../../components/Field';
import Button from '../../components/Button';
import { useAuth, SAMPLE_ADMIN_MOBILE, SAMPLE_ADMIN_OTP } from '../../context/AuthContext';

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
    <div className="section">
      <div className="container" style={{ maxWidth: 460 }}>
        <span className="eyebrow">Admin Portal</span>
        <h1 className="section-title" style={{ fontSize: 'clamp(26px,2.5vw,34px)' }}>Admin Login</h1>
        <div className="card" style={{ padding: 22 }}>
          <form onSubmit={submit}>
            <Field label="Mobile Number" required>
              <input className="input-control" type="tel" value={form.mobile} onChange={(e)=>setForm({...form, mobile: e.target.value})} required />
            </Field>
            <Field label="OTP" required>
              <input className="input-control" value={form.otp} onChange={(e)=>setForm({...form, otp: e.target.value})} placeholder="Enter OTP" required />
            </Field>
            {error ? <p style={{ color: '#cf3f3f', fontSize: 13 }}>{error}</p> : null}
            <Button type="submit" style={{ width: '100%' }}>Sign in</Button>
          </form>
          <p style={{ color: 'var(--muted)', marginTop: 12, fontSize: 12 }}>Sample: mobile {SAMPLE_ADMIN_MOBILE}, OTP {SAMPLE_ADMIN_OTP}</p>
          <p style={{ marginTop: 10 }}><Link to="/" style={{ color: 'var(--navy)', textDecoration: 'underline' }}>Back to website</Link></p>
        </div>
      </div>
    </div>
  );
}
