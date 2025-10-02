// app/components/SplashScreen.tsx
'use client';

import React, { useState, useEffect } from 'react';
import './SplashScreen.css';
import GlitchElement from './GlitchElement'; // Import the new component

const SplashScreen: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [shouldFadeOut, setShouldFadeOut] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const fadeOutTimer = setTimeout(() => {
      setShouldFadeOut(true);
    }, 2500);
    return () => clearTimeout(fadeOutTimer);
  }, []);

  if (!isMounted) {
    return null;
  }

  // Create an array to hold our random glitch elements
  const glitchElements = Array.from({ length: 15 }).map((_, i) => (
    <GlitchElement key={i} />
  ));

  return (
    <div className={`splash-screen ${shouldFadeOut ? 'fade-out' : ''}`}>
      {/* Render the random glitch elements in the background */}
      <div className="glitch-elements-container">{glitchElements}</div>
      
      <div className="splash-content">
        <h1 className="glitch" data-text="Codiezz">
          Codiezz
        </h1>
      </div>
    </div>
  );
};

export default SplashScreen;
