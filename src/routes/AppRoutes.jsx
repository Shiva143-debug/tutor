import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { AppProvider } from '../context/AppContext';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from './ProtectedRoute';

import Home from '../pages/Home/Home';
import About from '../pages/Home/About';
import FindTutors from '../pages/Home/FindTutors';
import BecomeTutor from '../pages/Home/BecomeTutor';
import Contact from '../pages/Home/Contact';
import Login from '../pages/Auth/Login';
import AdminLogin from '../pages/Auth/AdminLogin';
import RegistrationSuccess from '../pages/Auth/RegistrationSuccess';
import TeacherFlow from '../pages/Teacher/TeacherFlow';
import TeacherPayment from '../pages/Teacher/TeacherPayment';
import StudentFlow from '../pages/Student/StudentFlow';
import StudentPayment from '../pages/Student/StudentPayment';
import AdminDashboard from '../pages/Admin/AdminDashboard';
import AdminRegistrations from '../pages/Admin/AdminRegistrations';
import AdminTeachers from '../pages/Admin/AdminTeachers';
import AdminStudents from '../pages/Admin/AdminStudents';
import AdminPayments from '../pages/Admin/AdminPayments';
import AdminSettingsPages from '../pages/Admin/AdminSettingsPages';
import AdminReports from '../pages/Admin/AdminReports';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="find-tutors" element={<FindTutors />} />
              <Route path="become-tutor" element={<BecomeTutor />} />
              <Route path="contact" element={<Contact />} />
              <Route path="login" element={<Login />} />

              {/* Teacher routes (new + legacy aliases) */}
              <Route path="teacher/register" element={<TeacherFlow />} />
              <Route path="teacher/enrollment" element={<TeacherFlow />} />
              <Route path="teacher/payment" element={<TeacherPayment />} />
              <Route path="teacher/success" element={<RegistrationSuccess roleLabel="Teacher" />} />
              <Route path="register/teacher" element={<TeacherFlow />} />
              <Route path="register/teacher/payment" element={<TeacherPayment />} />

              {/* Student routes */}
              <Route path="student/register" element={<StudentFlow />} />
              <Route path="student/enrollment" element={<StudentFlow />} />
              <Route path="student/payment" element={<StudentPayment />} />
              <Route path="student/success" element={<RegistrationSuccess roleLabel="Student" />} />
              <Route path="register/student" element={<StudentFlow />} />
              <Route path="register/student/payment" element={<StudentPayment />} />

              <Route path="registration/success" element={<RegistrationSuccess />} />
            </Route>

            <Route path="/admin/login" element={<AdminLogin />} />

            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="registrations" element={<AdminRegistrations />} />
              <Route path="teachers" element={<AdminTeachers />} />
              <Route path="students" element={<AdminStudents />} />
              <Route path="payments" element={<AdminPayments />} />
              <Route path="fees" element={<AdminSettingsPages />} />
              <Route path="subjects" element={<AdminSettingsPages />} />
              <Route path="classes" element={<AdminSettingsPages />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="settings" element={<AdminSettingsPages />} />
            </Route>
          </Routes>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
