import { Link } from 'react-router-dom';
import './InfoPages.css';

export default function BecomeTutor() {
  return (
    <div className="info-page">
      <div className="container">
        <div className="info-head">
          <span className="eyebrow">Become a Tutor</span>
          <h1 className="section-title">Share your expertise with students who need it</h1>
          <p className="info-lead">Build a professional profile, choose how you teach, and connect with motivated learners.</p>
        </div>
        <div className="info-card">
          <p>
            Create a professional tutor profile, list the subjects and classes you teach, choose your preferred mode, and complete a secure registration payment.
          </p>
          <div className="info-actions">
            <Link to="/teacher/register" className="btn btn-primary">Start Teacher Registration</Link>
          </div>
        </div>
        <div className="info-grid">
          <article className="info-tile">
            <span className="info-tile-icon pi pi-id-card" />
            <h3>Professional profile</h3>
            <p>Showcase your qualifications, experience, subjects, and teaching boards.</p>
          </article>
          <article className="info-tile">
            <span className="info-tile-icon pi pi-globe" />
            <h3>Teach your way</h3>
            <p>Pick online, in-person, or hybrid sessions and your preferred hours.</p>
          </article>
          <article className="info-tile">
            <span className="info-tile-icon pi pi-wallet" />
            <h3>Secure onboarding</h3>
            <p>Complete a simple one-time registration fee through a protected checkout.</p>
          </article>
        </div>
      </div>
    </div>
  );
}
