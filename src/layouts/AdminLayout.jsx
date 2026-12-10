import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/theme';
import tutorProfile from '../assets/tutor-profile.jpg';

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
            <button className="admin-mini-btn" onClick={toggleTheme} type="button">{theme === 'dark' ? 'Light' : 'Dark'}</button>
            <button className="console-profile" onClick={logout} title="Logout">
              <img src={tutorProfile} alt="" />
              <span><strong>{user?.name || 'Admin'}</strong><small>Admin</small></span>
              <i>⌄</i>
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
