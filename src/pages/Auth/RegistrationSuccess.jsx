import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../../components/Button';
import { formatCurrency } from '../../utils/storage';

export default function RegistrationSuccess({ roleLabel }) {
  const location = useLocation();
  const state = location.state || {};
  const label = roleLabel || state.type || 'Registration';
  return (
    <div className="registration-page" style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: 720 }}>
        <div className="card" style={{ padding: '28px 22px', textAlign: 'center', background: 'linear-gradient(180deg, #ffffff 0%, #f6fbf8 100%)', border: '1px solid #d7eadf', boxShadow: '0 20px 50px rgba(16,64,36,.08)' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, #e8f7ee, #d6f0df)', color: '#1f9d63', display: 'grid', placeItems: 'center', margin: '0 auto 14px', fontSize: 34, boxShadow: 'inset 0 0 0 6px #f3fbf5' }}>✓</div>
          <p style={{ margin: 0, fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: '#5a7d67' }}>{label} completed</p>
          <h1 style={{ margin: '8px 0 8px', color: 'var(--navy)', fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)', letterSpacing: '-.03em' }}>Payment Successful</h1>
          <p style={{ color: 'var(--muted)', margin: '0 auto 18px', maxWidth: 520 }}>Your registration has been submitted successfully. Our team will review and contact you shortly.</p>
          <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'left', background: '#ffffff', border: '1px solid #e4ebe6', borderRadius: 14, padding: 18 }}>
            <div style={{ display: 'grid', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, borderBottom: '1px solid #eef2ee', paddingBottom: 8 }}>
                <span style={{ color: '#6b7688', fontSize: 13 }}>Registration ID</span>
                <span style={{ color: 'var(--text)', fontWeight: 600 }}>{state.id || 'N/A'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, borderBottom: '1px solid #eef2ee', paddingBottom: 8 }}>
                <span style={{ color: '#6b7688', fontSize: 13 }}>Amount Paid</span>
                <span style={{ color: 'var(--text)', fontWeight: 600 }}>{state.amount ? formatCurrency(state.amount) : 'N/A'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, borderBottom: state.className || (state.subjects && state.subjects.length) ? '1px solid #eef2ee' : 'none', paddingBottom: state.className || (state.subjects && state.subjects.length) ? 8 : 0 }}>
                <span style={{ color: '#6b7688', fontSize: 13 }}>Payment Method</span>
                <span style={{ color: 'var(--text)', fontWeight: 600 }}>{state.method || 'N/A'}</span>
              </div>
              {state.className ? (
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, borderBottom: state.subjects && state.subjects.length ? '1px solid #eef2ee' : 'none', paddingBottom: state.subjects && state.subjects.length ? 8 : 0 }}>
                  <span style={{ color: '#6b7688', fontSize: 13 }}>Class</span>
                  <span style={{ color: 'var(--text)', fontWeight: 600 }}>{state.className}</span>
                </div>
              ) : null}
              {state.subjects && state.subjects.length ? (
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                  <span style={{ color: '#6b7688', fontSize: 13 }}>Subjects</span>
                  <span style={{ color: 'var(--text)', fontWeight: 600, textAlign: 'right' }}>{state.subjects.join(', ')}</span>
                </div>
              ) : null}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 18 }}>
            <Link to="/"><Button>Back to Home</Button></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
