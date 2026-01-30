import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading, role } = useAuth();
  const location = useLocation();

  if (loading) {
    // You could replace this with a loading spinner component
    return <div className="flex h-screen items-center justify-center text-white">Loading...</div>;
  }

  if (!user) {
    // User is not logged in, redirect to login page
    return <Navigate to="/login-portal" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    // User is logged in but doesn't have the required role
    // Redirect to their appropriate dashboard based on their actual role
    if (role === 'vc') return <Navigate to="/dashboard/vc" replace />;
    if (role === 'provc') return <Navigate to="/dashboard/provc" replace />;
    if (role === 'dean') return <Navigate to="/dashboard/dean" replace />;
    if (role === 'director') return <Navigate to="/dashboard/director" replace />;
    if (role === 'hod') return <Navigate to="/dashboard/hod" replace />;
    if (role === 'faculty') return <Navigate to="/dashboard/faculty" replace />;
    
    // Fallback if role is unknown
    return <Navigate to="/login-portal" replace />;
  }

  return children;
};

export default ProtectedRoute;
