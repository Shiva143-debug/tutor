import { Link } from 'react-router-dom';
import './InfoPages.css';

export default function FindTutors() {
  return (
    <div className="info-page">
      <div className="container">
        <div className="info-head">
          <span className="eyebrow">Find Tutors</span>
          <h1 className="section-title">Connect with the right tutor</h1>
          <p className="info-lead">Share your class, subject, board, and mode preferences so our team can guide the best tutor match.</p>
        </div>
        <div className="info-card">
          <p>
            Tutor search and matching can be connected to a backend service. Students can register now and share their requirements,
            which the admin team reviews to recommend a suitable teacher.
          </p>
          <div className="info-actions">
            <Link to="/student/register" className="btn btn-primary">Register as Student</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
          </div>
        </div>
        <div className="info-grid">
          <article className="info-tile">
            <span className="info-tile-icon pi pi-user-edit" />
            <h3>Share your goals</h3>
            <p>Tell us the subjects, class, and learning outcomes you want to focus on.</p>
          </article>
          <article className="info-tile">
            <span className="info-tile-icon pi pi-calendar" />
            <h3>Set your schedule</h3>
            <p>Choose preferred days and timings so matches fit your routine.</p>
          </article>
          <article className="info-tile">
            <span className="info-tile-icon pi pi-check-circle" />
            <h3>Get matched</h3>
            <p>Our team reviews your requirements and suggests the right tutor.</p>
          </article>
        </div>
      </div>
    </div>
  );
}
