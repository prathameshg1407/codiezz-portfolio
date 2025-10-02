// app/components/GlitchElement.tsx
import React from 'react';
import './SplashScreen.css'; // We'll use the same CSS file

const GlitchElement: React.FC = () => {
  // Generate random positions and animation delays
  const style: React.CSSProperties = {
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    width: `${Math.random() * 100 + 20}px`,
    height: `${Math.random() * 3 + 1}px`,
    animationDelay: `${Math.random() * 2}s`,
  };

  return <div className="glitch-block" style={style}></div>;
};

export default GlitchElement;
