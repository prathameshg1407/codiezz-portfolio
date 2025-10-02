import React from 'react';

const Footer: React.FC = () => (
  <footer className="relative bg-[#10141b]/80 backdrop-blur-sm border-t border-gray-800/50 py-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm relative z-10">
      <p>&copy; {new Date().getFullYear()} Codiezz. Digital Excellence, Simplified.</p>
      <div className="flex justify-center space-x-6 mt-4">
        <a href="#" className="hover:text-blue-500 transition duration-200">LinkedIn</a>
        <a href="#" className="hover:text-blue-500 transition duration-200">GitHub</a>
        <a href="#" className="hover:text-blue-500 transition duration-200">Email</a>
      </div>
    </div>
  </footer>
);

export default Footer;
