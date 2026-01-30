import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AdminDashboard from './pages/admin-dashboard';
import TeacherAnalyticsHub from './pages/teacher-analytics-hub';
import StudentProfileDeepDive from './pages/student-profile-deep-dive';
import AIRiskAssessmentCenter from './pages/ai-risk-assessment-center';
import HODDepartmentDashboard from './pages/hod-department-dashboard';
import LoginPortal from './pages/login-portal';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

const Routes = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          {/* Public Routes */}
          <Route path="/" element={<Navigate to="/login-portal" replace />} />
          <Route path="/login-portal" element={<LoginPortal />} />
          
        {/* VC / Pro-VC Routes */}
          <Route 
          path="/dashboard/vc" 
          element={
            <ProtectedRoute allowedRoles={['vc']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/dashboard/provc" 
          element={
            <ProtectedRoute allowedRoles={['provc']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Dean / Director Routes */}
        <Route 
          path="/dashboard/dean" 
          element={
            <ProtectedRoute allowedRoles={['dean']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/dashboard/director" 
          element={
            <ProtectedRoute allowedRoles={['director']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />

          {/* Faculty (Class Teacher) Routes */}
          <Route 
            path="/dashboard/faculty" 
            element={
              <ProtectedRoute allowedRoles={['faculty']}>
                <TeacherAnalyticsHub />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student-profile-deep-dive" 
            element={
              <ProtectedRoute allowedRoles={['faculty', 'hod', 'dean', 'director', 'vc', 'provc']}>
                <StudentProfileDeepDive />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/ai-risk-assessment-center" 
            element={
              <ProtectedRoute allowedRoles={['faculty', 'hod', 'dean', 'director', 'vc', 'provc']}>
                <AIRiskAssessmentCenter />
              </ProtectedRoute>
            } 
          />

          {/* HOD Routes */}
          <Route 
            path="/dashboard/hod" 
            element={
              <ProtectedRoute allowedRoles={['hod']}>
                <HODDepartmentDashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Catch all */}
          <Route path="*" element={<NotFound />} />
        </RouterRoutes>
        </ErrorBoundary>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default Routes;
