import React from 'react';
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

const ProjectCard = ({ title, description, techStack, githubUrl, demoUrl }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative p-6 rounded-xl backdrop-blur-sm 
                 bg-nude-200/30 dark:bg-nude-800/30 
                 border border-nude-300/50 dark:border-nude-700/50 
                 hover:border-accent/50 
                 transition-all duration-300 
                 hover:scale-[1.02] hover:shadow-xl hover:shadow-nude-300/20 dark:hover:shadow-nude-800/20"
    >
      {/* Project Title */}
      <h3 className="text-xl font-bold text-nude-800 dark:text-nude-100 mb-3 
                     group-hover:text-accent transition-colors duration-300">
        {title}
      </h3>
      
      {/* Project Description */}
      <p className="text-nude-700/90 dark:text-nude-300/90 mb-4 text-sm leading-relaxed">
        {description}
      </p>

      {/* Tech Stack Badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        {techStack.map((tech, index) => (
          <span
            key={index}
            className="px-2 py-1 text-xs font-medium
                     bg-nude-300/30 dark:bg-nude-700/30 
                     text-nude-700 dark:text-nude-300 
                     rounded-md transform transition-all duration-300
                     group-hover:bg-accent/10 group-hover:text-accent"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 text-sm font-medium
                     bg-gray-100 dark:bg-gray-800
                     text-gray-800 dark:text-white
                     rounded-lg 
                     hover:bg-gray-200 dark:hover:bg-gray-700
                     transition-all duration-300
                     flex items-center gap-2 shadow-sm"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          GitHub
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 text-sm font-medium
                     bg-accent/10 text-accent 
                     rounded-lg 
                     hover:bg-accent/20
                     transition-all duration-300
                     flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
          </svg>
          Live Demo
        </motion.a>
      </div>
    </motion.div>
  );
};

ProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  techStack: PropTypes.arrayOf(PropTypes.string).isRequired,
  githubUrl: PropTypes.string.isRequired,
  demoUrl: PropTypes.string.isRequired
};

export default ProjectCard;