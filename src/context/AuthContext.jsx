import React, { createContext, useContext, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Sample credentials (for demo). Backend integration later.
export const SAMPLE_ADMIN_MOBILE = '9876543210';
export const SAMPLE_ADMIN_OTP = '1234';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('tutor_auth') || 'null'); } catch { return null; }
  });

  // Mobile-based login (sample). Replace with real API later.
  const login = (mobile, otp) => {
    if (mobile === SAMPLE_ADMIN_MOBILE && otp === SAMPLE_ADMIN_OTP) {
      const u = { mobile, role: 'admin', name: 'John Verma' };
      localStorage.setItem('tutor_auth', JSON.stringify(u));
      setUser(u);
      navigate('/admin/dashboard');
      return { ok: true };
    }
    return { ok: false, message: `Invalid credentials. Use mobile ${SAMPLE_ADMIN_MOBILE} and OTP ${SAMPLE_ADMIN_OTP}` };
  };

  const logout = () => {
    localStorage.removeItem('tutor_auth');
    setUser(null);
    navigate('/');
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
