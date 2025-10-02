'use client';

import React, { useEffect, useState } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import Icon from './Icon'; // Assuming you have an Icon component

const Approach: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const controls = useAnimation();

  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  const terminalSequence = [
    { text: '> npm run create:web', color: 'text-blue-400', delay: 0 },
    { text: 'Building project structure...', color: 'text-yellow-400', delay: 1000 },
    { text: 'Installing dependencies...', color: 'text-gray-400', delay: 2000 },
    { text: '✓ Project codiezz-client initialized successfully.', color: 'text-green-500', delay: 3000 },
    { text: '', color: '', delay: 3500 },
    { text: '<CleanCode />', color: 'text-white font-bold', delay: 4000 },
    { text: '<ResponsiveDesign />', color: 'text-blue-300', delay: 4500 },
    { text: '<PerformanceFirst />', color: 'text-purple-300', delay: 5000 },
    { text: '<SEOOptimized />', color: 'text-green-300', delay: 5500 },
  ];

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
      
      // Terminal animation
      if (terminalLines.length === 0) {
        terminalSequence.forEach((line, index) => {
          setTimeout(() => {
            setTerminalLines(prev => [...prev, line.text]);
            setCurrentLineIndex(index);
          }, line.delay);
        });
      }
    }
  }, [isInView, controls, terminalSequence, terminalLines.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  // FIXED: Removed problematic ease property
  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  // FIXED: Removed problematic ease property
  const listItemVariants = {
    hidden: { opacity: 0, x: -30, scale: 0.8 },
    visible: (index: number) => ({
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.1
      }
    })
  };

  // FIXED: Removed problematic ease property
  const codeBlockVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.8
      }
    }
  };

  // Alternative with spring animation (often looks better)
  const springItemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 20,
        duration: 0.6
      }
    }
  };

  const approachItems = [
    {
      title: 'Affordable & Transparent',
      description: 'Cost-effective solutions without sacrificing quality or clarity.',
      icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z'
    },
    {
      title: 'Scalable Solutions',
      description: 'We build for tomorrow, ensuring your product can grow with your business.',
      icon: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z'
    },
    {
      title: 'Experienced Team',
      description: 'Direct access to seasoned developers and designers.',
      icon: 'M16 7c0-2.21-1.79-4-4-4S8 4.79 8 7s1.79 4 4 4 4-1.79 4-4zM12 14c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'
    }
  ];

  return (
    <section id="approach" className="relative py-20 sm:py-32 overflow-hidden">
      {/* Background Animation Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Text Content */}
          <motion.div 
            variants={itemVariants}
            className="lg:order-2 space-y-8"
          >
            <div>
              <motion.span
                className="text-blue-400 uppercase tracking-widest text-sm font-bold"
                variants={itemVariants}
              >
                Our Philosophy
              </motion.span>
              <motion.h2
                className="text-4xl sm:text-5xl font-bold mt-2 text-white leading-tight"
                variants={itemVariants}
              >
                The Codiezz Difference
              </motion.h2>
            </div>

            <motion.p
              className="text-gray-300 text-lg leading-relaxed"
              variants={itemVariants}
            >
              As a freelance company, we offer the agility and focused attention of a dedicated partner, free from the overhead of large agencies. Our process is transparent, collaborative, and entirely driven by your success.
            </motion.p>

            <motion.div className="space-y-6">
              {approachItems.map((item, index) => (
                <motion.div
                  key={index}
                  custom={index}
                  variants={listItemVariants}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white/5 transition-colors duration-300 cursor-pointer group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="flex-shrink-0 w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center group-hover:bg-blue-500/20 transition-colors duration-300"
                  >
                    <Icon 
                      path="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                      className="w-6 h-6 text-blue-500" 
                    />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="#contact"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <span>Start Your Project</span>
                <motion.svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  whileHover={{ x: 3 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </motion.svg>
              </a>
            </motion.div>
          </motion.div>

          {/* Animated Code Terminal */}
          <motion.div
            variants={codeBlockVariants}
            className="lg:order-1 relative"
          >
            <motion.div
              className="relative rounded-2xl overflow-hidden shadow-2xl card backdrop-blur-sm border border-white/10"
              whileHover={{ scale: 1.02, rotateY: 2 }}
              transition={{ duration: 0.3 }}
            >
              {/* Terminal Header */}
              <div className="bg-gray-800/50 px-6 py-4 border-b border-gray-700/50">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="ml-4 text-gray-400 text-sm font-medium">terminal</span>
                </div>
              </div>

              {/* Terminal Content */}
              <div className="p-6 font-mono text-sm min-h-[300px] flex flex-col justify-center relative overflow-hidden">
                {/* Background Code Effect */}
                <div className="absolute inset-0 opacity-5">
                  <pre className="text-blue-500 text-xs leading-loose">
                    {`function buildAmazingWebsite() {
  const technologies = ['React', 'Next.js', 'TypeScript'];
  const features = ['Fast', 'Scalable', 'Beautiful'];
  return { technologies, features };
}`}
                  </pre>
                </div>

                {/* Animated Terminal Lines */}
                <div className="relative z-10 space-y-2">
                  {terminalLines.map((line, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`${terminalSequence[index]?.color || 'text-gray-400'}`}
                    >
                      {line}
                      {index === currentLineIndex && (
                        <motion.span
                          className="inline-block w-2 h-4 bg-blue-400 ml-1"
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ duration: 0.8, repeat: Infinity }}
                        />
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Approach;