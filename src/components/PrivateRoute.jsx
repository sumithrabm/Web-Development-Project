import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ADMIN_EMAILS } from '../firebase/config';
import { useAuth } from '../hooks/useAuth';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-DEFAULT dark:bg-background-dark">
        <div className="w-16 h-16 border-4 border-primary-DEFAULT/20 border-t-primary-DEFAULT rounded-full animate-spin" />
      </div>
    );
  }

  // If not logged in, redirect to login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If logged in but email doesn't match, redirect to access-denied
  if (!ADMIN_EMAILS.includes(user.email.toLowerCase())) {
    return <Navigate to="/access-denied" replace />;
  }

  return children;
};

export default PrivateRoute;