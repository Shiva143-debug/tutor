/**
 * Backend API layer (placeholder).
 * Connect these functions to your real backend later.
 *
 * Example:
 * export const api = {
 *   login: (payload) => fetch('/api/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
 *   ...
 * };
 */

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

export const api = {
  // Auth
  login: async (payload) => {
    // TODO: POST `${API_BASE}/api/auth/login`
    console.log('[api.login] payload:', payload);
    return { ok: false, message: 'Not connected to backend yet' };
  },

  // Teacher
  registerTeacher: async (payload) => {
    // TODO: POST `${API_BASE}/api/teachers/register`
    console.log('[api.registerTeacher] payload:', payload);
    return { ok: true, data: payload };
  },

  // Student
  registerStudent: async (payload) => {
    // TODO: POST `${API_BASE}/api/students/register`
    console.log('[api.registerStudent] payload:', payload);
    return { ok: true, data: payload };
  },

  // Payments (e.g. verify Razorpay)
  verifyPayment: async (payload) => {
    // TODO: POST `${API_BASE}/api/payments/verify`
    console.log('[api.verifyPayment] payload:', payload);
    return { ok: true, data: payload };
  },

  // Admin lists (fetch real data later)
  fetchTeachers: async () => {
    // TODO: GET `${API_BASE}/api/admin/teachers`
    console.log('[api.fetchTeachers]');
    return [];
  },
  fetchStudents: async () => {
    // TODO: GET `${API_BASE}/api/admin/students`
    console.log('[api.fetchStudents]');
    return [];
  },
};

export default api;
