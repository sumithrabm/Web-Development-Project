import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, googleProvider, ADMIN_EMAILS } from '../firebase/config';
import { signInWithPopup, signOut } from 'firebase/auth';
import { useNavigate, useLocation } from 'react-router-dom';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Check if user is admin
  const checkAdminStatus = (user) => {
    if (!user?.email) return false;
    const userEmail = user.email.toLowerCase();
    return ADMIN_EMAILS.some(email => email.toLowerCase() === userEmail);
  };

  useEffect(() => {
    // Listen for auth state changes
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      try {
        if (user) {
          const isUserAdmin = checkAdminStatus(user);
          setUser(user);
          setIsAdmin(isUserAdmin);

          if (location.pathname.startsWith('/admin')) {
            if (!isUserAdmin) {
              await signOut(auth);
              setUser(null);
              setIsAdmin(false);
              navigate('/access-denied', { replace: true });
            }
          }
        } else {
          setUser(null);
          setIsAdmin(false);
          
          // Only redirect if trying to access protected admin routes
          if (location.pathname.startsWith('/admin') && 
              location.pathname !== '/admin' && 
              location.pathname !== '/access-denied') {
            navigate('/admin', { replace: true });
          }
        }
      } catch (error) {
        console.error('Auth state change error:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [navigate, location.pathname]);

  const signInWithGoogle = async () => {
    try {
      setError(null);
      const result = await signInWithPopup(auth, googleProvider);
      
      if (!checkAdminStatus(result.user)) {
        await signOut(auth);
        setUser(null);
        setIsAdmin(false);
        navigate('/access-denied', { replace: true });
        throw new Error('Unauthorized email address');
      }

      setUser(result.user);
      setIsAdmin(true);
      navigate('/admin/dashboard', { replace: true });
      return result.user;
    } catch (error) {
      console.error('Sign in error:', error);
      setError(error.message);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setIsAdmin(false);
      setError(null);
      navigate('/admin', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      setError(error.message);
      throw error;
    }
  };

  const value = {
    user,
    loading,
    error,
    isAdmin,
    signInWithGoogle,
    logout,
    isAuthenticated: !!user
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-DEFAULT dark:bg-background-dark">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-DEFAULT"></div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};