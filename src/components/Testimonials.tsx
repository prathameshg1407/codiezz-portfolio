import React from 'react';
import { AnimatedTestimonials } from './ui/animated-testimonials';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "Codiezz transformed our outdated website into a fast, modern platform. Their communication was excellent, and the delivery was ahead of schedule. Highly recommended for scalable web solutions.",
      name: "Jane Doe",
      designation: "CEO, GrowthSpark",
      src: "https://images.unsplash.com/photo-1494790108755-2616b612b647?q=80&w=3387&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      rotation: -2,
    },
    {
      quote: "We needed a complex internal tool built quickly, and Codiezz delivered a clean, robust solution that immediately streamlined our operations.",
      name: "John Smith",
      designation: "CTO, DataFlow Inc.",
      src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      rotation: 1,
    },
    {
      quote: "The team at Codiezz exceeded our expectations with their attention to detail and innovative approach. Our new platform has significantly improved user engagement.",
      name: "Sarah Martinez",
      designation: "Head of Digital, TechVision",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      rotation: -1,
    },
    {
      quote: "Outstanding support and professional execution. Codiezz delivered a mobile app that perfectly matches our brand and business requirements.",
      name: "Michael Chen",
      designation: "Founder, StartupLab",
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=3387&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      rotation: 2,
    },
    {
      quote: "The scalability and performance of our new system have been game-changing. Codiezz's expertise in modern web technologies is unmatched.",
      name: "Emily Rodriguez",
      designation: "VP of Engineering, CloudTech",
      src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      rotation: 0,
    },
  ];

  return (
    <section id="testimonials" className="relative py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-blue-400 uppercase tracking-widest text-sm font-bold">Social Proof</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-2 mb-12 text-white">What Our Clients Say</h2>
        </div>
        <AnimatedTestimonials testimonials={testimonials} />
      </div>
    </section>
  );
};

export default Testimonials;
