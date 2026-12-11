import { Link, Outlet, useLocation } from 'react-router-dom';
import './MainLayout.css';
import { useTheme } from '../context/theme';

export default function MainLayout() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const hideFooter = [
    '/login',
    '/contact',
    '/teacher/register',
    '/teacher/enrollment',
    '/teacher/payment',
    '/teacher/success',
    '/student/register',
    '/student/enrollment',
    '/student/payment',
    '/student/success',
    '/registration/success',
  ].some((p) => pathname.startsWith(p));

  return (
    <div className="main-site">
      <header className="site-header">
        <div className="container site-nav">
          <Link to="/" className="brand" aria-label="BrightPath Tutors home">
            <span className="brand-mark">BP</span>
            <span className="brand-text">
              <strong>BrightPath Tutors</strong>
            </span>
          </Link>
          <div className="nav-actions">
            <button className="btn btn-secondary theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
              <i className={theme === 'dark' ? 'pi pi-sun' : 'pi pi-moon'} aria-hidden="true" />
              <span className="nav-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <Link to="/login" className="btn btn-primary" aria-label="Login">
              <i className="pi pi-sign-in" aria-hidden="true" />
              <span className="nav-label">Login</span>
            </Link>
          </div>
        </div>
      </header>

      <Outlet />

      {!hideFooter && (
        <footer className="site-footer space-footer">
          <div className="footer-stars" aria-hidden="true">
            <i /><i /><i /><i /><i /><i /><i /><i />
          </div>
          <div className="footer-orbit" aria-hidden="true"><span /></div>
          <div className="container footer-top">
            <div>
              <span className="footer-kicker">Your learning journey begins here</span>
              <h2>Ready to find your path?</h2>
            </div>
            <div className="footer-top-actions">
              <Link to="/student/register" className="btn footer-primary">Become a Student</Link>
              <Link to="/teacher/register" className="btn footer-secondary">Become a Teacher</Link>
            </div>
          </div>
          <div className="container footer-grid">
            <div className="footer-brand">
              <div className="footer-logo"><span>B</span><strong>BrightPath Tutors</strong></div>
              <p>Personalized tutoring, trusted teachers, and a clear path to academic confidence.</p>
            </div>
            <div>
              <h4>Explore</h4>
              <Link to="/student/register">Find a tutor</Link>
              <Link to="/teacher/register">Become a tutor</Link>
              <Link to="/about">About BrightPath</Link>
            </div>
            <div>
              <h4>Contact</h4>
              <a href="mailto:support@brightpathtutors.com">support@brightpathtutors.com</a>
              <a href="tel:+919876543210">+91 98765 43210</a>
              <span>Mon–Sat · 9 AM–7 PM</span>
            </div>
            <div>
              <h4>Admin</h4>
              <Link to="/admin/login">Admin portal</Link>
              <Link to="/contact">Help &amp; support</Link>
            </div>
          </div>
          <div className="container footer-bottom">© 2026 BrightPath Tutors. All rights reserved.</div>
        </footer>
      )}
    </div>
  );
}
