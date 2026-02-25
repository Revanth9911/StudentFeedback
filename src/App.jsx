import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { FeedbackProvider } from './context/FeedbackContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/common/ProtectedRoute';

import Login from './pages/Login';

// Admin
import AdminLayout from './pages/admin/AdminLayout';
import AdminHome from './pages/admin/AdminHome';
import CreateForm from './pages/admin/CreateForm';
import ManageForms from './pages/admin/ManageForms';
import FeedbackAnalysis from './pages/admin/FeedbackAnalysis';
import AdminCourses from './pages/admin/AdminCourses';

// Student
import StudentLayout from './pages/student/StudentLayout';
import StudentHome from './pages/student/StudentHome';
import StudentForms from './pages/student/StudentForms';
import FeedbackFormPage from './pages/student/FeedbackFormPage';
import ViewResults from './pages/student/ViewResults';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <FeedbackProvider>
          <ToastProvider>
          <Routes>
            {/* Public */}
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute role="admin">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminHome />} />
              <Route path="create-form" element={<CreateForm />} />
              <Route path="forms" element={<ManageForms />} />
              <Route path="analytics" element={<FeedbackAnalysis />} />
              <Route path="courses" element={<AdminCourses />} />
            </Route>

            {/* Student Routes */}
            <Route
              path="/student"
              element={
                <ProtectedRoute role="student">
                  <StudentLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/student/dashboard" replace />} />
              <Route path="dashboard" element={<StudentHome />} />
              <Route path="forms" element={<StudentForms />} />
              <Route path="feedback/:formId" element={<FeedbackFormPage />} />
              <Route path="results" element={<ViewResults />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
          </ToastProvider>
        </FeedbackProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
