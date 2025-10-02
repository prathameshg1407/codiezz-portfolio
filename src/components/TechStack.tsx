"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface Technology {
  name: string;
  logo: string;
  ext?: 'png' | 'svg' | 'jpg' | 'jpeg' | 'webp';
}

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5 } 
  },
};

// FIX: Removed the unused 'fadeInUpSpring' variable.
// const fadeInUpSpring = { ... };

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const TechStack: React.FC = () => {
  const technologies: Technology[] = [
    { name: "React/Next.js", logo: "react", ext: "png" },
    { name: "Node.js/Express", logo: "node", ext: "svg" },
    { name: "Flutter/Dart", logo: "flutter" },
    { name: "Tailwind CSS", logo: "tailwind", ext: "svg" },
    { name: "PostgreSQL", logo: "sql" },
    { name: "AWS/Vercel", logo: "aws", ext: "png" },
    { name: "Figma", logo: "figma" },
    { name: "TypeScript", logo: "ts", ext: "svg" },
  ];

  return (
    <motion.section
      id="techstack"
      className="relative py-20 sm:py-32 border-b border-gray-800/50"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.span 
          className="text-blue-400 uppercase tracking-widest text-sm font-bold"
          variants={fadeInUp}
        >
          Our Foundation
        </motion.span>
        <motion.h2 
          className="text-4xl sm:text-5xl font-bold mt-2 mb-16 text-white"
          variants={fadeInUp}
        >
          Technologies We Master
        </motion.h2>
        
        <motion.div 
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-8 justify-items-center"
          variants={staggerContainer}
        >
          {technologies.map((tech, index) => (
            <motion.div 
              key={tech.name} 
              className="flex flex-col items-center group"
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <div className="w-20 h-20 mb-3 p-4 bg-gray-800/40 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:bg-blue-500/20 group-hover:scale-110">
                <Image
                  src={`/images/tech/${tech.logo.toLowerCase()}.${tech.ext || 'png'}`}
                  alt={`${tech.name} Logo`}
                  width={48}
                  height={48}
                  className="object-contain"
                  unoptimized={true} 
                />
              </div>
              <span className="text-sm text-gray-400 transition-colors duration-300 group-hover:text-white">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default TechStack;
