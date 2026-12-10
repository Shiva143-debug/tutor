import React from 'react';
import { Link } from 'react-router-dom';

export default function FindTutors() {
  return (
    <div className="section">
      <div className="container">
        <span className="eyebrow">Find Tutors</span>
        <h1 className="section-title">Browse tutor requirements and connect with the right fit</h1>
        <div className="card" style={{ padding: 28 }}>
          <p style={{ color: 'var(--muted)', marginTop: 0 }}>
            This page is ready for tutor search and matching integration. Students can register and share class, subject, board, and mode preferences so the admin/team can guide the best tutor matches.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/student/register" className="btn btn-primary">Register as Student</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
