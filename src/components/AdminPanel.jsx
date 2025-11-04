import React, { useEffect, useState } from 'react';
import { db, COLLECTIONS } from '../firebase/config';
import { collection, query, orderBy, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';

const AdminPanel = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Verify admin status on mount and changes
    if (!user || !isAdmin) {
      navigate('/admin');
      return;
    }
    
    fetchMessages();
  }, [navigate, user, isAdmin]);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Query contact submissions ordered by timestamp
      const q = query(
        collection(db, COLLECTIONS.CONTACTS), 
        orderBy('timestamp', 'desc')
      );
      const querySnapshot = await getDocs(q);
      
      // Transform raw data into formatted messages
      const messageList = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          // Format timestamp if it exists and is a Firestore timestamp
          timestamp: data.timestamp?.toDate ? 
            data.timestamp.toDate().toLocaleString() : 
            new Date(data.timestamp).toLocaleString()
        };
      });
      
      setMessages(messageList);
    } catch (err) {
      console.error('Error fetching messages:', err);
      setError('Failed to fetch contact submissions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (messageId) => {
    try {
      // Delete from Firestore
      await deleteDoc(doc(db, COLLECTIONS.CONTACTS, messageId));
      // Update local state
      setMessages(messages.filter(msg => msg.id !== messageId));
    } catch (err) {
      console.error('Error deleting message:', err);
      setError('Failed to delete message. Please try again.');
    }
  };

  // Use auth from context instead of directly
  const { logout } = useAuth();
  
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/admin', { replace: true });
    } catch (err) {
      console.error('Error logging out:', err);
      setError('Failed to log out. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-nude-50 dark:bg-nude-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-nude-800 dark:text-nude-100">
            Admin Panel - Messages
          </h1>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="px-4 py-2 bg-accent/10 text-accent rounded-lg 
                       hover:bg-accent/20 transition-all duration-300"
          >
            Logout
          </motion.button>
        </div>

        {error && (
          <div className="p-4 mb-6 text-sm rounded-lg bg-red-100 text-red-700 
                         dark:bg-red-900/50 dark:text-red-300">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-8 text-nude-600 dark:text-nude-400">
            Loading messages...
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center py-8 text-nude-600 dark:text-nude-400">
            No messages found
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl backdrop-blur-sm 
                         bg-nude-200/30 dark:bg-nude-800/30 
                         border border-nude-300/50 dark:border-nude-700/50">
            <table className="w-full">
              <thead>
                <tr className="border-b border-nude-300/50 dark:border-nude-700/50">
                  <th className="px-6 py-4 text-left text-sm font-medium text-nude-800 dark:text-nude-200">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-nude-800 dark:text-nude-200">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-nude-800 dark:text-nude-200">Message</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-nude-800 dark:text-nude-200">Date</th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-nude-800 dark:text-nude-200">Action</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {messages.map((message) => (
                    <motion.tr
                      key={message.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="border-b border-nude-300/50 dark:border-nude-700/50 
                               hover:bg-nude-300/20 dark:hover:bg-nude-700/20"
                    >
                      <td className="px-6 py-4 text-sm text-nude-700 dark:text-nude-300">
                        {message.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-nude-700 dark:text-nude-300">
                        {message.email}
                      </td>
                      <td className="px-6 py-4 text-sm text-nude-700 dark:text-nude-300">
                        {message.message}
                      </td>
                      <td className="px-6 py-4 text-sm text-nude-700 dark:text-nude-300">
                        {message.timestamp || 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => {
                            if (window.confirm('Are you sure you want to delete this message?')) {
                              handleDelete(message.id);
                            }
                          }}
                          className="text-red-500 hover:text-red-700 dark:text-red-400 
                                   dark:hover:text-red-300 transition-colors duration-300
                                   focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2
                                   dark:focus:ring-offset-nude-800 rounded"
                        >
                          Delete
                        </motion.button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;