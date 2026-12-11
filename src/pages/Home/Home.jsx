import { Link } from 'react-router-dom';

const heroIcons = [
  { icon: 'pi pi-star', className: 'home-float-icon home-float-icon-1' },
  { icon: 'pi pi-book', className: 'home-float-icon home-float-icon-2' },
  { icon: 'pi pi-graduation-cap', className: 'home-float-icon home-float-icon-3' },
  { icon: 'pi pi-lightbulb', className: 'home-float-icon home-float-icon-4' },
  { icon: 'pi pi-users', className: 'home-float-icon home-float-icon-5' },
  { icon: 'pi pi-shield', className: 'home-float-icon home-float-icon-6' },
];

export default function Home() {
  return (
    <div className="main-home">
      <section className="hero hero-animated">
        <div className="hero-float-shape hero-float-shape-a" aria-hidden="true" />
        <div className="hero-float-shape hero-float-shape-b" aria-hidden="true" />
        <div className="hero-float-shape hero-float-shape-c" aria-hidden="true" />
        <div className="hero-float-shape hero-float-shape-d" aria-hidden="true" />
        {heroIcons.map((item) => (
          <span key={item.className} className={item.className} aria-hidden="true"><i className={item.icon} /></span>
        ))}
        <div className="container hero-grid">
          <div className="hero-copy hero-animate-in">
            <span className="hero-kicker">Personalised K-12 tutoring</span>
            <h1>Personalised K-12<br />Tutoring, Built on Trust.</h1>
            <p>
              Trusted, verified tutors for focused learning at home or online.
              We help every student build confidence with a calm, structured approach.
            </p>
            <div className="hero-actions">
              <Link to="/student/register" className="btn btn-primary home-btn-shine">Become a Student</Link>
              <Link to="/teacher/register" className="btn btn-secondary home-btn-shine">Become a Teacher</Link>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="hero-metrics hero-animate-from-right">
            {[
              ['500+', 'Registered Tutors'],
              ['1,200+', 'Students'],
              ['40+', 'Subjects'],
              ['98%', 'Satisfaction'],
            ].map(([value, label]) => (
              <div className="hero-metric" key={label}><strong>{value}</strong><span>{label}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-intro">
        <div className="container">
          <div className="profile-card home-reveal">
            <div className="profile-photo home-photo-float" aria-label="BrightPath tutor profile">
              <span className="home-photo-badge"><i className="pi pi-verified" /> Verified tutors</span>
            </div>
            <div className="profile-copy">
              <h2>Built by tutors, for learners to make tutor matching transparent</h2>
              <p>
                We are a team of experienced educators who understand the challenges of finding
                the right tutor. Our platform makes the process clear, thoughtful, and reliable.
              </p>
              <div className="profile-features">
                <div className="profile-feature">
                  <span className="feature-icon pi pi-shield" />
                  <strong>Verified tutors</strong>
                  <small>Credentials and experience checked</small>
                </div>
                <div className="profile-feature">
                  <span className="feature-icon pi pi-sync" />
                  <strong>Flexible learning</strong>
                  <small>Online, in-person, or hybrid</small>
                </div>
                <div className="profile-feature">
                  <span className="feature-icon pi pi-lock" />
                  <strong>Safe &amp; secure</strong>
                  <small>Clear and protected registration</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="enrollment-section">
        <div className="container">
          <h2>Choose how you want to learn</h2>
          <div className="enrollment-grid">
            <article className="enrollment-card enrollment-card-float">
              <span className="enrollment-icon pi pi-graduation-cap" />
              <div>
                <h3>Teacher Enrollment</h3>
                <p>Apply to become a tutor, share your expertise, and connect with students seeking support.</p>
              </div>
              <Link to="/teacher/register" className="btn btn-primary home-btn-shine">Start as Teacher</Link>
            </article>
            <article className="enrollment-card enrollment-card-float enrollment-card-delay">
              <span className="enrollment-icon pi pi-user" />
              <div>
                <h3>Student Enrollment</h3>
                <p>Register as a student, share your goals, and find the right tutor for your needs.</p>
              </div>
              <Link to="/student/register" className="btn btn-primary home-btn-shine">Start as Student</Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
