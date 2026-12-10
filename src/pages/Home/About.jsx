import React from 'react';

export default function About() {
  return (
    <div className="section">
      <div className="container">
        <span className="eyebrow">About BrightPath Tutors</span>
        <h1 className="section-title">A trusted platform for quality tutoring</h1>
        <div className="card" style={{ padding: 28 }}>
          <p style={{ color: 'var(--muted)', marginTop: 0 }}>
            BrightPath Tutors helps students discover the right teachers and helps teachers present their expertise professionally.
            Our platform is designed to simplify registration, improve communication, and support organized tutoring operations.
          </p>
          <p style={{ color: 'var(--muted)' }}>
            We focus on transparent profiles, flexible teaching modes, and admin-managed workflows for registrations, payments, and platform data.
          </p>
        </div>
      </div>
    </div>
  );
}
