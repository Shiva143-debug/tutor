import React, { useState } from 'react';
import Field from '../../components/Field';
import Button from '../../components/Button';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="section">
      <div className="container">
        <span className="eyebrow">Contact Us</span>
        <h1 className="section-title">We’re here to help</h1>
        <div className="card" style={{ padding: 28, maxWidth: 760 }}>
          {sent ? (
            <div className="badge success" style={{ padding: '10px 14px' }}>Message submitted successfully. Our team will contact you soon.</div>
          ) : (
            <form onSubmit={submit}>
              <Field label="Full Name" required><input className="input-control" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
              <Field label="Email Address" required><input type="email" className="input-control" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
              <Field label="Message" required><textarea className="textarea-control" rows="4" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></Field>
              <Button type="submit">Send Message</Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
