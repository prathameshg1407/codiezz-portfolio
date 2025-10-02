'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform, useAnimation } from 'framer-motion';
import Icon from './Icon';

interface Project {
  title: string;
  technologies: string;
  category: string;
  description: string;
  status: string;
  gradient: string;
  icon: string;
}

const Portfolio: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  const controls = useAnimation();
  const [isPaused, setIsPaused] = useState(false);

  const projects: Project[] = [
    {
      title: "FinTech Dashboard",
      technologies: "React, Node.js, PostgreSQL",
      category: "Web Application",
      description: "Real-time financial analytics platform with advanced data visualization and trading capabilities.",
      status: "Live",
      gradient: "from-emerald-500 to-blue-600",
      icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
    },
    {
      title: "E-Commerce Mobile App",
      technologies: "Flutter, Firebase",
      category: "Mobile App",
      description: "Cross-platform shopping app with AR try-on features and seamless checkout experience.",
      status: "In Development",
      gradient: "from-purple-500 to-pink-600",
      icon: "M7 4V2C7 1.45 7.45 1 8 1H16C16.55 1 17 1.45 17 2V4H20C20.55 4 21 4.45 21 5S20.55 6 20 6H19V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V6H4C3.45 6 3 5.55 3 5S3.45 4 4 4H7Z"
    },
    {
      title: "Interactive Marketing Site",
      technologies: "Next.js, Tailwind CSS",
      category: "Website",
      description: "Award-winning marketing website with smooth animations and conversion optimization.",
      status: "Live",
      gradient: "from-orange-500 to-red-600",
      icon: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"
    },
    {
      title: "AI-Powered SaaS Platform",
      technologies: "Next.js, Python, OpenAI",
      category: "SaaS Platform",
      description: "Intelligent content generation platform with machine learning capabilities and team collaboration.",
      status: "Beta",
      gradient: "from-cyan-500 to-blue-600",
      icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
    },
    {
      title: "Healthcare Management System",
      technologies: "React, .NET Core, SQL Server",
      category: "Enterprise Software",
      description: "Comprehensive patient management system with scheduling, billing, and telemedicine features.",
      status: "Live",
      gradient: "from-green-500 to-teal-600",
      icon: "M19 8h-2v3h-3v2h3v3h2v-3h3v-2h-3V8zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"
    },
    {
      title: "Crypto Trading Bot",
      technologies: "Python, WebSocket, Redis",
      category: "Trading System",
      description: "Automated cryptocurrency trading system with advanced algorithms and risk management.",
      status: "Private Beta",
      gradient: "from-yellow-500 to-orange-600",
      icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
    },
    {
      title: "Social Media Analytics",
      technologies: "Vue.js, Node.js, MongoDB",
      category: "Analytics Platform",
      description: "Social media insights platform with sentiment analysis and influencer discovery tools.",
      status: "Live",
      gradient: "from-indigo-500 to-purple-600",
      icon: "M16 7c0-2.21-1.79-4-4-4S8 4.79 8 7s1.79 4 4 4 4-1.79 4-4zM12 14c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
    },
    {
      title: "Real Estate Platform",
      technologies: "React Native, GraphQL, PostgreSQL",
      category: "Mobile Platform",
      description: "Property listing and virtual tour platform with AR visualization and mortgage calculator.",
      status: "In Development",
      gradient: "from-rose-500 to-pink-600",
      icon: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"
    },
    {
      title: "Learning Management System",
      technologies: "Laravel, MySQL, Vue.js",
      category: "Educational Platform",
      description: "Interactive learning platform with video streaming, assessments, and progress tracking.",
      status: "Live",
      gradient: "from-blue-500 to-indigo-600",
      icon: "M12 3L1 9l4 2.18v6L12 21l7-3.82v-6L23 9l-11-6zM5 13.18v4L12 19l7-1.82v-4L12 15l-7-1.82z"
    }
  ];

  // Duplicate projects for infinite loop
  const infiniteProjects = [...projects, ...projects, ...projects];

  // Infinite scroll animation
  useEffect(() => {
    if (isInView && !isPaused) {
      controls.start({
        x: [0, -100 * projects.length],
        transition: {
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 40,
            ease: "linear",
          },
        },
      });
    }
  }, [controls, isInView, isPaused, projects.length]);

  const handleMouseEnter = () => {
    setIsPaused(true);
    controls.stop();
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    if (isInView) {
      controls.start({
        x: [0, -100 * projects.length],
        transition: {
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 40,
            ease: "linear",
          },
        },
      });
    }
  };

  // 3D Card Component
  const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useSpring(useTransform(mouseY, [-300, 300], [10, -10]));
    const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-10, 10]));

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      
      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      mouseX.set(event.clientX - centerX);
      mouseY.set(event.clientY - centerY);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    return (
      <motion.div
        ref={cardRef}
        whileHover={{ 
          scale: 1.05,
          transition: { duration: 0.3 }
        }}
        style={{
          perspective: 1000,
          rotateX,
          rotateY,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative flex-shrink-0 w-80 h-[500px]"
      >
        <div className="card relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 backdrop-blur-sm h-full">
          {/* Animated Background Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
          
          {/* Status Badge */}
          <div className="absolute top-4 right-4 z-20">
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                project.status === 'Live' 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : project.status === 'In Development'
                  ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                  : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
              }`}
            >
              {project.status}
            </motion.span>
          </div>

          {/* Card Content */}
          <div className="relative z-10 p-6 h-full flex flex-col">
            {/* Project Visual Area */}
            <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl mb-6 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
              {/* Animated Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
              </div>
              
              {/* Floating Icon */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                whileHover={{ 
                  scale: 1.1,
                  rotate: 5
                }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${project.gradient} p-4 shadow-2xl`}>
                  <Icon path={project.icon} className="w-full h-full text-white" />
                </div>
              </motion.div>

              {/* Animated Particles */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-blue-400 rounded-full"
                    style={{
                      left: `${20 + i * 30}%`,
                      top: `${30 + i * 20}%`,
                    }}
                    animate={{
                      y: [-20, 20, -20],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 2 + i * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Project Info */}
            <div className="flex-1 space-y-4">
              <div>
                <span className="text-blue-400 text-xs font-medium uppercase tracking-wider">
                  {project.category}
                </span>
                <h4 className="text-xl font-bold text-white mt-1 group-hover:text-blue-300 transition-colors duration-300">
                  {project.title}
                </h4>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed flex-1">
                {project.description}
              </p>

              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.split(', ').map((tech, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * i }}
                      className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-md border border-blue-500/20"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <motion.a
                  href="#"
                  className="inline-flex items-center text-blue-400 hover:text-blue-300 text-sm font-medium group-hover:translate-x-1 transition-transform duration-300"
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Case Study
                  <motion.div
                    className="ml-2"
                    whileHover={{ x: 3 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <Icon path="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" className="w-4 h-4" />
                  </motion.div>
                </motion.a>
              </div>
            </div>
          </div>

          {/* Hover Border Animation */}
          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${project.gradient} p-[1px]`}>
              <div className="w-full h-full rounded-2xl bg-black/80" />
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="portfolio" className="relative py-20 sm:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="text-blue-400 uppercase tracking-widest text-sm font-bold"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.2 }}
          >
            Our Work
          </motion.span>
          <motion.h2
            className="text-4xl sm:text-5xl font-bold mt-2 text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Featured Projects
          </motion.h2>
          <motion.p
            className="text-gray-300 text-lg mt-4 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.4 }}
          >
            Explore our diverse portfolio of successful projects across various industries and technologies.
          </motion.p>
        </motion.div>

        {/* Infinite Slider Container */}
        <div 
          ref={ref}
          className="relative overflow-hidden"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Gradient Overlays for smooth edges */}
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-black via-black/50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-black via-black/50 to-transparent z-10 pointer-events-none" />
          
          {/* Infinite Sliding Container */}
          <motion.div
            className="flex gap-8 py-4"
            style={{ width: `${infiniteProjects.length * 20}rem` }}
            animate={controls}
            initial={{ x: 0 }}
          >
            {infiniteProjects.map((project, index) => (
              <ProjectCard 
                key={`${project.title}-${index}`} 
                project={project} 
                index={index} 
              />
            ))}
          </motion.div>
        </div>

        {/* Controls */}
        <motion.div
          className="flex justify-center items-center space-x-4 mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <motion.button
            className="flex items-center space-x-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-gray-300 text-sm transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsPaused(!isPaused)}
          >
            {isPaused ? (
              <>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                <span>Play</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span>Pause</span>
              </>
            )}
          </motion.button>
          
          <span className="text-gray-500 text-sm">Hover to pause • Auto-scrolling</span>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <motion.a
            href="#contact"
            className="btn-primary inline-flex items-center space-x-2"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Start Your Project</span>
            <motion.svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              whileHover={{ x: 3 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </motion.svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
