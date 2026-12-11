import './InfoPages.css';

export default function About() {
  return (
    <div className="info-page">
      <div className="container">
        <div className="info-head">
          <span className="eyebrow">About BrightPath Tutors</span>
          <h1 className="section-title">A trusted platform for quality tutoring</h1>
          <p className="info-lead">Transparent profiles, flexible learning modes, and a clear path from registration to the right tutor.</p>
        </div>
        <div className="info-card">
          <p>
            BrightPath Tutors helps students discover the right teachers and helps teachers present their expertise professionally.
            Our platform is designed to simplify registration, improve communication, and support organized tutoring operations.
          </p>
          <p>
            We focus on transparent profiles, flexible teaching modes, and admin-managed workflows for registrations, payments, and platform data.
          </p>
        </div>
        <div className="info-grid">
          <article className="info-tile">
            <span className="info-tile-icon pi pi-shield" />
            <h3>Verified profiles</h3>
            <p>Tutor credentials and experience are reviewed before profiles are shared with learners.</p>
          </article>
          <article className="info-tile">
            <span className="info-tile-icon pi pi-sync" />
            <h3>Flexible learning</h3>
            <p>Choose online, in-person, or hybrid teaching to match your schedule and comfort.</p>
          </article>
          <article className="info-tile">
            <span className="info-tile-icon pi pi-lock" />
            <h3>Clear process</h3>
            <p>Structured registration and secure payments keep every step organized and transparent.</p>
          </article>
        </div>
      </div>
    </div>
  );
}
