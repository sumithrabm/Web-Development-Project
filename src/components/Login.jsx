import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { ADMIN_EMAILS } from '../firebase/config';
import styles from './styles/GridPattern.module.css';

const Login = () => {
  const { signInWithGoogle, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleGoogleSignIn = async () => {
    try {
      const user = await signInWithGoogle();
      if (ADMIN_EMAILS.includes(user.email.toLowerCase())) {
        navigate(from, { replace: true });
      } else {
        navigate('/access-denied', { replace: true });
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background-DEFAULT to-nude-100 dark:from-background-dark dark:to-nude-800">
      {/* Background Patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={styles.gridBackgroundFaded}></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full mx-4 p-8 rounded-2xl overflow-hidden relative"
      >
        {/* Glass Background */}
        <div className="absolute inset-0 bg-white/10 dark:bg-white/5 backdrop-blur-md rounded-2xl border border-white/20 dark:border-white/10 shadow-xl" />

        {/* Content */}
        <div className="relative space-y-8 text-center">
          {/* Logo */}
          <div className="w-20 h-20 mx-auto bg-gradient-to-tr from-primary-DEFAULT to-primary-dark rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-text-DEFAULT dark:text-text-dark">
              Admin Access
            </h2>
            <p className="text-nude-600 dark:text-nude-300">
              Sign in to access the admin panel
            </p>
          </div>

          <motion.button
            onClick={handleGoogleSignIn}
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 px-4 bg-primary-DEFAULT/10 hover:bg-primary-DEFAULT/20 
                     text-primary-dark dark:text-primary-light rounded-lg backdrop-blur-sm 
                     transition-all flex items-center justify-center gap-3 disabled:opacity-50 
                     disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-primary-DEFAULT/20 border-t-primary-DEFAULT rounded-full animate-spin" />
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Sign in with Google
              </>
            )}
          </motion.button>

          <p className="text-sm text-nude-600 dark:text-nude-300">
            <a href="/" className="text-primary-DEFAULT hover:underline">Return to public portfolio</a>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;