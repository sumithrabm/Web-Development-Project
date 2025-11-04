import React from 'react';
import { motion } from 'framer-motion';

const ExperienceCard = ({ role, company, duration, responsibilities }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="relative p-6 bg-white rounded-xl backdrop-blur-sm border border-gray-200 shadow-lg hover:border-primary-DEFAULT hover:shadow-xl transition-all duration-300"
  >
    <div className="space-y-4">
      <div>
        <h3 className="text-xl font-poppins font-bold bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text">
          {role}
        </h3>
        <p className="font-poppins text-gray-800 font-semibold">{company}</p>
        <p className="text-sm font-inter text-gray-500">{duration}</p>
      </div>
      <ul className="space-y-2">
        {responsibilities.map((item, index) => (
          <li key={index} className="flex items-start gap-2 text-gray-600">
            <span className="mt-1.5">
              <svg className="w-4 h-4 text-primary-DEFAULT" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  </motion.div>
);

const Experience = () => {
  const experiences = [
    {
      role: "Python Full Stack Developer Intern",
      company: "Scontinent Technology",
      duration: "June 2024 - Present",
      responsibilities: [
        "Developing full stack web applications using Python, React, HTML, CSS, and JavaScript",
        "Building scalable and user-friendly applications in collaboration with team members",
        "Implementing responsive designs and ensuring cross-browser compatibility",
        "Working with RESTful APIs and managing database operations",
        "Participating in code reviews and agile development processes"
      ]
    },
    {
      role: "Machine Learning Intern",
      company: "Basal Analytics Technology",
      duration: "January 2024 - March 2024",
      responsibilities: [
        "Created a maze-solving agent using reinforcement learning techniques",
        "Integrated MLflow for experiment tracking and model versioning",
        "Gained hands-on exposure to real ML project development cycles",
        "Collaborated with data scientists on model optimization",
        "Documented project methodologies and results"
      ]
    }
  ];

  return (
    <section id="experience" className="relative py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8"
        >
          <h2 className="text-5xl font-poppins font-bold bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text inline-block">
            Experience
          </h2>
          
          <div className="mt-12 space-y-8">
            {experiences.map((exp, index) => (
              <ExperienceCard key={index} {...exp} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;