import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getContactSubmissions } from '../../firebase/contactService';

const ADMIN_EMAIL = 'sumithrabm08@gmail.com';

const ContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const checkAdminAndFetch = async () => {
      try {
        // No need to check admin status here as it's handled by ProtectedRoute
        await fetchMessages();
      } catch (error) {
        console.error('Error in admin check:', error);
      }
    };

    checkAdminAndFetch();
  }, []);

  const fetchMessages = async () => {
    try {
      const submissions = await getContactSubmissions();
      setMessages(submissions);
      setError(null);
    } catch (err) {
      setError('Failed to load messages. Please try again later.');
      console.error('Error fetching messages:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    // Handle Firestore Timestamp
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-DEFAULT"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-red-100 dark:bg-red-800/30 text-red-700 dark:text-red-300 p-4 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-primary-dark dark:text-primary-light">
          Contact Form Submissions
        </h2>
        <button
          onClick={fetchMessages}
          className="px-4 py-2 bg-primary-DEFAULT/10 dark:bg-primary-DEFAULT/5 
                   text-primary-dark dark:text-primary-light rounded-lg
                   hover:bg-primary-DEFAULT/20 dark:hover:bg-primary-DEFAULT/10 
                   transition-all duration-300"
        >
          Refresh
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-nude-100/50 dark:bg-nude-800/50">
              <th className="px-4 py-3 text-left text-nude-700 dark:text-nude-300">Date</th>
              <th className="px-4 py-3 text-left text-nude-700 dark:text-nude-300">Name</th>
              <th className="px-4 py-3 text-left text-nude-700 dark:text-nude-300">Email</th>
              <th className="px-4 py-3 text-left text-nude-700 dark:text-nude-300">Phone</th>
              <th className="px-4 py-3 text-left text-nude-700 dark:text-nude-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((message, index) => (
              <motion.tr
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-nude-200/50 dark:border-nude-700/50 
                         hover:bg-nude-100/30 dark:hover:bg-nude-800/30 transition-colors"
              >
                <td className="px-4 py-3 text-nude-600 dark:text-nude-300">
                  {formatDate(message.createdAt)}
                </td>
                <td className="px-4 py-3 text-nude-600 dark:text-nude-300">
                  {message.name || 'N/A'}
                </td>
                <td className="px-4 py-3 text-nude-600 dark:text-nude-300">
                  {message.email}
                </td>
                <td className="px-4 py-3 text-nude-600 dark:text-nude-300">
                  {message.phone || 'N/A'}
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => setSelectedMessage(message)}
                    className="text-primary-dark dark:text-primary-light hover:text-accent transition-colors"
                  >
                    View Message
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Message Modal */}
      <AnimatePresence>
        {selectedMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedMessage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-nude-800 rounded-lg p-6 max-w-2xl w-full shadow-xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-primary-dark dark:text-primary-light">
                  Message Details
                </h3>
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="text-nude-500 hover:text-nude-700 dark:text-nude-400 dark:hover:text-nude-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-nude-500 dark:text-nude-400">From</p>
                  <p className="text-nude-800 dark:text-nude-200">{selectedMessage.name || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-nude-500 dark:text-nude-400">Email</p>
                  <p className="text-nude-800 dark:text-nude-200">{selectedMessage.email}</p>
                </div>
                <div>
                  <p className="text-sm text-nude-500 dark:text-nude-400">Phone</p>
                  <p className="text-nude-800 dark:text-nude-200">{selectedMessage.phone || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-nude-500 dark:text-nude-400">Message</p>
                  <p className="text-nude-800 dark:text-nude-200 whitespace-pre-wrap">
                    {selectedMessage.message}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-nude-500 dark:text-nude-400">Sent on</p>
                  <p className="text-nude-800 dark:text-nude-200">
                    {formatDate(selectedMessage.createdAt)}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactMessages;