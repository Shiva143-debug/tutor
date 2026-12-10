import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="main-home">
      <section className="hero hero-animated">
        <div className="hero-float-shape hero-float-shape-a" aria-hidden="true" />
        <div className="hero-float-shape hero-float-shape-b" aria-hidden="true" />
        <div className="hero-float-shape hero-float-shape-c" aria-hidden="true" />
        <div className="hero-float-shape hero-float-shape-d" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy hero-animate-in">
            <span className="hero-kicker">Personalised K-12 tutoring</span>
            <h1>Personalised K-12<br />Tutoring, Built on Trust.</h1>
            <p>
              Trusted, verified tutors for focused learning at home or online.
              We help every student build confidence with a calm, structured approach.
            </p>
            <div className="hero-actions">
              <Link to="/student/register" className="btn btn-primary">Become a Student</Link>
              <Link to="/teacher/register" className="btn btn-secondary">Become a Teacher</Link>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="hero-metrics hero-animate-from-right">
            <div><strong>500+</strong><span>Registered Tutors</span></div>
            <div><strong>1,200+</strong><span>Students</span></div>
            <div><strong>40+</strong><span>Subjects</span></div>
            <div><strong>98%</strong><span>Satisfaction</span></div>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <div className="container">
          <div className="profile-card home-reveal">
            <div className="profile-photo" aria-label="BrightPath tutor profile" />
            <div className="profile-copy">
              <h2>Built by tutors, for learners to make tutor matching transparent</h2>
              <p>
                We are a team of experienced educators who understand the challenges of finding
                the right tutor. Our platform makes the process clear, thoughtful, and reliable.
              </p>
              <div className="profile-features">
                <div>
                  <span className="feature-icon">✓</span>
                  <strong>Verified tutors</strong>
                  <small>Credentials and experience checked</small>
                </div>
                <div>
                  <span className="feature-icon">↗</span>
                  <strong>Flexible learning</strong>
                  <small>Online, in-person, or hybrid</small>
                </div>
                <div>
                  <span className="feature-icon">♢</span>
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
            <article className="enrollment-card">
              <span className="enrollment-icon">♙</span>
              <div>
                <h3>Teacher Enrollment</h3>
                <p>Apply to become a tutor, share your expertise, and connect with students seeking support.</p>
              </div>
              <Link to="/teacher/register" className="btn btn-primary">Start as Teacher</Link>
            </article>
            <article className="enrollment-card">
              <span className="enrollment-icon">◎</span>
              <div>
                <h3>Student Enrollment</h3>
                <p>Register as a student, share your goals, and find the right tutor for your needs.</p>
              </div>
              <Link to="/student/register" className="btn btn-primary">Start as Student</Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
