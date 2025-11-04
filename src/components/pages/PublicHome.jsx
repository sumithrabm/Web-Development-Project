import React from 'react';
import Hero from '../Hero';
import Skills from '../Skills';
import Projects from '../Projects';
import Contact from '../Contact';
import Experience from '../Experience';

const PublicHome = () => {
  return (
    <>
      <div className="bg-gradient-to-br from-background-DEFAULT to-nude-100 dark:from-background-dark dark:to-nude-800">
        <Hero />
      </div>
      <div className="bg-white/50 dark:bg-nude-800/50 backdrop-blur-md">
        <Experience />
      </div>
      <div className="bg-nude-100/50 dark:bg-background-dark/50 backdrop-blur-md">
        <Skills />
      </div>
      <div className="bg-nude-100/50 dark:bg-background-dark/50 backdrop-blur-md">
        <Projects />
      </div>
      <div className="bg-white/50 dark:bg-nude-800/50 backdrop-blur-md">
        <Contact />
      </div>
    </>
  );
};

export default PublicHome;