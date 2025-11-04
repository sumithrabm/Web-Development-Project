import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="bg-background">
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Glow Effects */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50 opacity-50"></div>
          <div className="absolute top-20 -left-32 w-96 h-96 bg-primary-600/10 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 -right-32 w-96 h-96 bg-secondary-700/10 rounded-full filter blur-3xl"></div>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 sm:mt-0">
        <div className="text-center lg:text-left grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <motion.h1 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-poppins leading-tight"
              >
                <span className="text-secondary-700 dark:text-secondary-200 block sm:inline">Hi, I'm{" "}</span>
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="text-primary-600 dark:text-primary-400 font-extrabold block sm:inline"
                >
                  Sumithra BM
                </motion.span>
                <span className="block mt-4 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-700 dark:text-secondary-200">
                  Software Engineer
                </span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-lg text-gray-600 max-w-xl leading-relaxed"
              >
                A passionate Software Engineer with hands-on experience in full stack development and machine learning. 
                Dedicated to building scalable web applications and solving real-world problems with technology.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#about"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3.5 bg-gradient-to-r from-primary-600 to-blue-600 hover:from-primary-700 hover:to-blue-700
                          text-white font-bold text-lg rounded-lg transition-all duration-300 
                          inline-flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                About Me
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3.5 bg-gradient-to-r from-primary-600 to-blue-600 hover:from-primary-700 hover:to-blue-700
                          text-white font-bold text-lg rounded-lg transition-all duration-300 
                          inline-flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                Contact Me
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative order-1 lg:order-2"
          >
            <div className="aspect-square max-w-sm mx-auto relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#4A2B1D]/30 to-[#6B3D2E]/30 rounded-full filter blur-md group-hover:blur-lg transition-all duration-300" />
              
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-[#4A2B1D]/30 shadow-lg backdrop-blur-sm group-hover:border-[#6B3D2E]/50 group-hover:scale-[1.02] transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#4A2B1D]/10 to-[#6B3D2E]/20 group-hover:opacity-70 transition-opacity duration-300"></div>
                <img
                  src="/profile.png.jpeg"
                  alt="Sumithra BM"
                  className="w-full h-full object-cover object-center transform scale-110 group-hover:scale-[1.15] transition-transform duration-300"
                  style={{
                    objectFit: 'cover',
                    objectPosition: 'center 30%'
                  }}
                />
              </div>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-DEFAULT/20 rounded-full filter blur-xl group-hover:w-32 group-hover:h-32 group-hover:bg-primary-DEFAULT/30 transition-all duration-300" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary-DEFAULT/20 rounded-full filter blur-xl group-hover:w-40 group-hover:h-40 group-hover:bg-secondary-DEFAULT/30 transition-all duration-300" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-primary-DEFAULT/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: 'loop'
            }}
            className="w-2 h-2 bg-gradient-to-r from-primary-DEFAULT to-secondary-DEFAULT rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>

    <section id="about" className="relative min-h-screen py-20 flex items-center justify-center overflow-hidden bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8 max-w-3xl mx-auto"
        >
          <h2 className="text-5xl font-poppins font-bold bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text">
            About Me
          </h2>
          
          <div className="space-y-6">
            <p className="text-lg text-gray-600 leading-relaxed">
              I'm Sumithra B M, a Computer Science and Engineering graduate eager to begin my 
              professional journey in the IT industry. With a strong foundation in web development 
              and data analytics, I am passionate about learning, adapting, and contributing to 
              innovative projects.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              As a fresher, I am looking for opportunities where I can apply my knowledge, enhance 
              my skills, and grow into a successful software professional. My commitment to 
              continuous learning and problem-solving drives me to excel in every project I undertake.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              I believe in the power of technology to create positive change, and I'm excited to be 
              part of this dynamic and ever-evolving industry. My goal is to contribute meaningfully 
              to projects that make a difference while continuously expanding my technical expertise.
            </p>
          </div>

          <motion.div
            className="flex justify-center gap-6 mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-primary-600 to-blue-600 hover:from-primary-700 hover:to-blue-700
                        text-white font-bold text-lg rounded-lg transition-all duration-300
                        inline-flex items-center gap-2 shadow-lg hover:shadow-xl"
            >
              Get in Touch
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.a>
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-primary-600 to-blue-500 hover:from-primary-700 hover:to-blue-600
                        text-white font-bold text-lg rounded-lg transition-all duration-300
                        inline-flex items-center gap-2 shadow-lg hover:shadow-xl border border-transparent
                        hover:border-primary-400/20"
            >
              Resume
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  </div>
  );
};

export default Hero;