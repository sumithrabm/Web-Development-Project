import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ADMIN_EMAILS } from '../firebase/config';

const ProtectedRoute = ({ children }) => {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background-DEFAULT to-nude-100 dark:from-background-dark dark:to-nude-800">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-DEFAULT border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-nude-600 dark:text-nude-300 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  // Redirect to access denied if not admin
  if (!isAdmin) {
    return <Navigate to="/access-denied" replace />;
  }

  // Render children if user is authenticated and authorized
  return children;
};

export default ProtectedRoute;