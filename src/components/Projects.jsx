import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "Heart Disease Prediction using ML",
    description: "Built a machine learning model to predict heart disease using clinical datasets. The model analyzes various health parameters to provide early detection and risk assessment for heart disease.",
    techStack: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    githubUrl: "#",
    demoUrl: "#",
    category: "Machine Learning"
  },
  {
    title: "Object Detection with Voice Assistance",
    description: "Real-time object detection application using OpenCV and YOLO with voice guidance. Helps visually impaired users identify objects in their surroundings through voice feedback.",
    techStack: ["Python", "OpenCV", "YOLO", "pyttsx3"],
    githubUrl: "#",
    demoUrl: "#",
    category: "Computer Vision"
  },
  {
    title: "Maze Solver using Reinforcement Learning",
    description: "Designed a Reinforcement Learning agent to solve mazes autonomously. Used MLflow for experiment tracking and hyperparameter optimization.",
    techStack: ["Python", "Reinforcement Learning", "MLflow", "NumPy"],
    githubUrl: "#",
    demoUrl: "#",
    category: "AI/ML"
  },
  {
    title: "Online Shopping Web Portal",
    description: "Developed a responsive shopping website with intuitive UI and robust database logic. Features include user authentication, product catalog, and shopping cart functionality.",
    techStack: ["HTML", "CSS", "JavaScript", "MySQL"],
    githubUrl: "#",
    demoUrl: "#",
    category: "Web Development"
  }
];

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative p-6 backdrop-blur-sm bg-white dark:bg-gray-800/80 rounded-xl 
                border border-gray-200 dark:border-gray-700 
                hover:border-primary-600 dark:hover:border-primary-400 
                shadow-lg hover:shadow-xl transition-all duration-300"
    >
      {/* Category Tag */}
      <div className="absolute top-4 right-4 px-3 py-1 text-xs font-medium 
                    bg-primary-50 dark:bg-primary-900/30
                    text-primary-600 dark:text-primary-300 
                    border border-primary-100 dark:border-primary-800
                    rounded-full">
        {project.category}
      </div>

      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 
                    group-hover:text-primary-600 dark:group-hover:text-primary-400 
                    transition-colors duration-300">
        {project.title}
      </h3>
      
      <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
        {project.description}
      </p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.techStack.map((tech, index) => (
          <span
            key={index}
            className="px-2 py-1 text-xs 
                     bg-primary-50 dark:bg-primary-900/50 
                     text-primary-700 dark:text-primary-300 
                     rounded-md border border-primary-100 dark:border-primary-800"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-4">
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 text-sm font-medium
                   bg-gray-100 dark:bg-gray-800 
                   text-gray-800 dark:text-white
                   border border-gray-200 dark:border-gray-700
                   rounded-lg shadow-sm
                   hover:bg-gray-200 dark:hover:bg-gray-700
                   transition-all duration-300
                   flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          GitHub
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 text-sm font-medium
                   bg-primary-600 dark:bg-primary-500
                   text-white
                   rounded-lg shadow-sm
                   hover:bg-primary-700 dark:hover:bg-primary-600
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

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-primary-900/20 dark:via-gray-900 dark:to-secondary-900/20 opacity-30" />
        <div className="absolute top-40 -right-32 w-[30rem] h-[30rem] bg-primary-600/10 dark:bg-primary-400/10 rounded-full filter blur-3xl animate-pulse" />
        <div className="absolute bottom-40 -left-32 w-[35rem] h-[35rem] bg-secondary-600/10 dark:bg-secondary-400/10 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-primary-600 dark:text-primary-400 font-medium tracking-wider mb-4"
          >
            MY WORK
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text mb-6"
          >
            Featured Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg"
          >
            A collection of my recent work showcasing my expertise in machine learning, 
            computer vision, and web development.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8 lg:gap-10"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut"
              }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;