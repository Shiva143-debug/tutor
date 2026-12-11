import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/theme';
import tutorProfile from '../assets/tutor-profile.jpg';
import '../pages/Admin/Admin.css';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="admin-site">
      <header className="console-header">
        <div className="console-header-inner">
          <Link to="/admin/dashboard" className="console-brand">
            <span>B</span>
            <strong>BrightPath Tutors</strong>
          </Link>
          <div className="console-header-actions">
            <button className="admin-mini-btn" onClick={toggleTheme} type="button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
              <i className={theme === 'dark' ? 'pi pi-sun' : 'pi pi-moon'} aria-hidden="true" />
              <span className="nav-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <button className="console-profile" onClick={logout} title="Logout">
              <img src={tutorProfile} alt="" />
              <span><strong>{user?.name || 'Admin'}</strong><small>Administrator</small></span>
              <i className="pi pi-chevron-down" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <main className="console-main">
        <div className="console-container"><Outlet /></div>
      </main>
    </div>
  );
}
