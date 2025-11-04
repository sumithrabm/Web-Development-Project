import React from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import { DarkModeProvider } from '../../context/DarkModeContext';

const PublicLayout = ({ children }) => {
  return (
    <DarkModeProvider>
      <div className="min-h-screen bg-background-DEFAULT dark:bg-background-dark">
        <Navbar isPublic={true} />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </div>
    </DarkModeProvider>
  );
};

export default PublicLayout;