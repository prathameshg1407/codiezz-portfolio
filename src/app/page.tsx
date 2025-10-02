'use client';

import React from 'react';
import './globals.css'; // Import your global CSS file
import Navbar from '@/components/Navbar';
// import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Approach from '@/components/Approach';
import Portfolio from '@/components/Portfolio';
import Testimonials from '@/components/Testimonials';
import TechStack from '@/components/TechStack';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { HeroParallax } from '@/components/ui/hero-parallax';
import { products } from '@/lib/data';

const App: React.FC = () => {
  return (
    <div className="app-container">
      {/* Dark Veil Background System from Global CSS */}
      <div className="dark-veil">
        <div className="dark-veil__orb-1"></div>
        <div className="dark-veil__orb-2"></div>
        <div className="dark-veil__orb-3"></div>
        <div className="dark-veil__mesh"></div>
        <div className="dark-veil__noise"></div>
        <div className="dark-veil__depth"></div>
      </div>
      
      <div className="relative z-10">
        <Navbar />
        <main className="main-content">
          {/* <Hero /> */}
          <HeroParallax products={products} />
          <Services />
          <Approach />
          <Portfolio />
          <Testimonials />
          <TechStack />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
