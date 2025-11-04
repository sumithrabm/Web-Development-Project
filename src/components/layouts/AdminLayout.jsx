import React from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import { DarkModeProvider } from '../../context/DarkModeContext';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';

const AdminLayout = ({ children }) => {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-DEFAULT dark:bg-background-dark">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-DEFAULT"></div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return <Navigate to="/access-denied" replace />;
  }

  return (
    <DarkModeProvider>
      <div className="min-h-screen bg-background-DEFAULT dark:bg-background-dark">
        <Navbar isPublic={false} />
        <main className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {children}
        </main>
        <Footer />
      </div>
    </DarkModeProvider>
  );
};

export default AdminLayout;