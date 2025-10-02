"use client";
import React from 'react';
import { motion } from 'framer-motion';

// Mock definitions (as you had them)
const Icon = ({ path, className }: { path: string, className: string }) => <svg className={className} viewBox="0 0 24 24"><path d={path} fill="currentColor" /></svg>;
const servicesData = [
    { title: "Web Development", description: "Building responsive, high-performance web applications with modern frameworks.", iconPath: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.89V6.11c-2.33.6-4 2.76-4 5.89s1.67 5.29 4 5.89zm2 0c2.33-.6 4-2.76 4-5.89s-1.67-5.29-4-5.89v11.78z" },
    { title: "Mobile Apps", description: "Native and cross-platform mobile solutions for iOS and Android.", iconPath: "M15.5 1h-8C6.67 1 6 1.67 6 2.5v18c0 .83.67 1.5 1.5 1.5h8c.83 0 1.5-.67 1.5-1.5v-18c0-.83-.67-1.5-1.5-1.5zM12 20.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM15 17H9V4h6v13z" },
    { title: "UI/UX Design", description: "Creating intuitive and engaging user experiences.", iconPath: "M12 11.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5.67-1.5 1.5-1.5zM19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm0 16H5V5h14v14z" },
    { title: "Cloud Integration", description: "Seamless deployment and scaling on AWS, Azure, or GCP.", iconPath: "M19.35 10.04C18.67 6.59 15.64 4 12 4c-3.72 0-6.83 2.53-7.77 6.07C2.49 10.37 1 12.62 1 15c0 3.31 2.69 6 6 6h12c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" },
    { title: "SEO & Marketing", description: "Optimizing your digital presence for maximum visibility and traffic.", iconPath: "M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.89-1.99 2L3 19c0 1.11.89 2 2 2h14c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2h-1V1h-2zm3 18H5V8h14v11z" }
];

// SOLUTION 1: Remove the ease property entirely (simplest fix)
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.6
    } 
  },
};

// SOLUTION 2: Use spring animation instead (often better than easing)
const fadeInUpSpring = {
  initial: { opacity: 0, y: 30 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      type: "spring",
      stiffness: 120,
      damping: 20,
      duration: 0.6
    } 
  },
};

// SOLUTION 3: Define transition separately
const fadeInUpSeparate = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const Services: React.FC = () => (
  <section id="services" className="relative py-20 sm:py-32 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <motion.div 
        className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-start"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        {/* Left Side - Text Content */}
        <div className="space-y-8">
          <motion.div variants={fadeInUp}>
            <span className="text-blue-400 uppercase tracking-widest text-sm font-bold">What We Do</span>
            <h2 className="text-4xl sm:text-5xl font-bold mt-2 text-white leading-tight">Our Core Expertise</h2>
          </motion.div>
          
          <motion.p variants={fadeInUp} className="text-lg text-gray-300 leading-relaxed">
            We specialize in cutting-edge web development, mobile applications, and digital solutions that drive business growth. Our team combines technical expertise with creative innovation to deliver exceptional results.
          </motion.p>
          
          <motion.div variants={staggerContainer} className="space-y-4">
            {servicesData.slice(0, 4).map((service) => (
              <motion.div key={service.title} variants={fadeInUp} className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0"></div>
                <span className="text-gray-300 font-medium">{service.title}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeInUp} className="pt-4">
            <a href="#contact" className="btn-primary">
              Start Your Project
            </a>
          </motion.div>
        </div>

        {/* Right Side - Alternative Bento Grid */}
        <motion.div 
          className="grid grid-cols-3 grid-rows-3 gap-4 h-[700px]"
          variants={staggerContainer}
        >
          {/* Large Featured Service */}
          <motion.div 
            variants={fadeInUp} 
            transition={{ duration: 0.6, delay: 0.1 }}
            className="col-span-2 row-span-2 card p-8 flex flex-col justify-between group hover:scale-[1.02] transition-all duration-500 relative overflow-hidden"
          >
            <div className="absolute top-4 right-4 opacity-10">
              <Icon path={servicesData[0]?.iconPath} className="w-24 h-24 text-blue-500" />
            </div>
            <div className="relative z-10">
              <Icon path={servicesData[0]?.iconPath} className="w-12 h-12 text-blue-500 mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-bold text-white mb-4 leading-tight">{servicesData[0]?.title}</h3>
              <p className="text-gray-300 text-base leading-relaxed mb-6">{servicesData[0]?.description}</p>
              <div className="flex items-center text-blue-400 text-sm font-medium group-hover:text-blue-300 transition-colors duration-300">
                <span>Learn More</span>
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Small Service 1 */}
          <motion.div 
            variants={fadeInUp} 
            transition={{ duration: 0.6, delay: 0.2 }}
            className="col-span-1 row-span-1 card p-6 flex flex-col justify-center items-center text-center group hover:scale-[1.02] transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <Icon path={servicesData[1]?.iconPath} className="w-10 h-10 text-blue-500 mb-4 group-hover:scale-110 transition-transform duration-300 relative z-10" />
            <h3 className="text-lg font-semibold text-white mb-2 leading-tight relative z-10">{servicesData[1]?.title}</h3>
            <p className="text-gray-400 text-xs leading-relaxed relative z-10">{servicesData[1]?.description.substring(0, 80)}...</p>
          </motion.div>

          {/* Small Service 2 */}
          <motion.div 
            variants={fadeInUp} 
            transition={{ duration: 0.6, delay: 0.3 }}
            className="col-span-1 row-span-1 card p-6 flex flex-col justify-center items-center text-center group hover:scale-[1.02] transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <Icon path={servicesData[2]?.iconPath} className="w-10 h-10 text-blue-500 mb-4 group-hover:scale-110 transition-transform duration-300 relative z-10" />
            <h3 className="text-lg font-semibold text-white mb-2 leading-tight relative z-10">{servicesData[2]?.title}</h3>
            <p className="text-gray-400 text-xs leading-relaxed relative z-10">{servicesData[2]?.description.substring(0, 80)}...</p>
          </motion.div>

          {/* Wide Service */}
          <motion.div 
            variants={fadeInUp} 
            transition={{ duration: 0.6, delay: 0.4 }}
            className="col-span-3 row-span-1 card p-6 flex items-center space-x-6 group hover:scale-[1.01] transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-5">
              <Icon path={servicesData[3]?.iconPath} className="w-20 h-20 text-blue-500" />
            </div>
            <div className="flex items-center space-x-6 flex-1 relative z-10">
              {/* Service 4 */}
              <div className="flex items-center space-x-4 flex-1">
                <Icon path={servicesData[3]?.iconPath} className="w-10 h-10 text-blue-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">{servicesData[3]?.title}</h3>
                  <p className="text-gray-400 text-sm">{servicesData[3]?.description.substring(0, 100)}...</p>
                </div>
              </div>
              {/* Divider */}
              <div className="w-px h-16 bg-gray-700"></div>
              {/* Service 5 */}
              <div className="flex items-center space-x-4 flex-1">
                <Icon path={servicesData[4]?.iconPath} className="w-10 h-10 text-blue-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">{servicesData[4]?.title}</h3>
                  <p className="text-gray-400 text-sm">{servicesData[4]?.description.substring(0, 100)}...</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default Services;