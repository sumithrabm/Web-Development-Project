import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { ContactMessages } from '../admin';

const ADMIN_EMAIL = 'sumithrabm08@gmail.com';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="bg-white/50 dark:bg-nude-800/50 backdrop-blur-md rounded-lg p-6">
        <h1 className="text-2xl font-bold text-primary-dark dark:text-primary-light mb-4">
          Admin Dashboard
        </h1>
        <p className="text-nude-600 dark:text-nude-300">
          Welcome back, {user?.displayName}
        </p>
      </div>

      <div className="grid gap-6">
        {/* Quick Actions */}
        <div className="bg-white/50 dark:bg-nude-800/50 backdrop-blur-md rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-primary-dark dark:text-primary-light">
                Quick Actions
              </h2>
              <p className="text-nude-600 dark:text-nude-300 mt-1">
                Manage your portfolio settings and access
              </p>
            </div>
            <button
              onClick={logout}
              className="px-4 py-2 bg-primary-DEFAULT/10 dark:bg-primary-DEFAULT/5 
                       text-primary-dark dark:text-primary-light rounded-lg
                       hover:bg-primary-DEFAULT/20 dark:hover:bg-primary-DEFAULT/10 
                       transition-all duration-300 flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Contact Messages */}
        <div className="bg-white/50 dark:bg-nude-800/50 backdrop-blur-md rounded-lg p-6">
          <ContactMessages />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;