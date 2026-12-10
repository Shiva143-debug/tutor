import React from 'react';
import { Link } from 'react-router-dom';

export default function BecomeTutor() {
  return (
    <div className="section">
      <div className="container">
        <span className="eyebrow">Become a Tutor</span>
        <h1 className="section-title">Share your expertise with students who need it</h1>
        <div className="card" style={{ padding: 28 }}>
          <p style={{ color: 'var(--muted)', marginTop: 0 }}>
            Create a professional tutor profile, list the subjects and classes you teach, choose your preferred mode, and complete a secure registration payment.
          </p>
          <Link to="/teacher/register" className="btn btn-primary">Start Teacher Registration</Link>
        </div>
      </div>
    </div>
  );
}
