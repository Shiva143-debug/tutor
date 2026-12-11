import { useState } from 'react';
import Field from '../../components/Field';
import Button from '../../components/Button';
import './InfoPages.css';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="info-page">
      <div className="container">
        <div className="info-head">
          <span className="eyebrow">Contact Us</span>
          <h1 className="section-title">We’re here to help</h1>
          <p className="info-lead">Have a question about registration or tutor matching? Send us a message.</p>
        </div>
        <div className="info-card">
          {sent ? (
            <div className="info-success"><i className="pi pi-check-circle" /> Message submitted successfully. Our team will contact you soon.</div>
          ) : (
            <form onSubmit={submit} className="info-form">
              <Field label="Full Name" required><input className="input-control" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></Field>
              <Field label="Email Address" required><input type="email" className="input-control" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@example.com" /></Field>
              <Field label="Message" required className="is-wide"><textarea className="textarea-control" rows="4" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help?" /></Field>
              <div className="info-actions is-wide"><Button type="submit"><i className="pi pi-send" /> Send Message</Button></div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
