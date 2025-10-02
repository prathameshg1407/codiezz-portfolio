'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavLink {
  href: string;
  label: string;
}

const navLinks: NavLink[] = [
  { href: '#services', label: 'Services' },
  { href: '#approach', label: 'Approach' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#techstack', label: 'Tech Stack' },
  { href: '#contact', label: 'Contact' },
];

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar-floating">
      <div className="nav-container">
        <div className="flex items-center">
          <a href="#top" className="text-lg font-bold text-[var(--foreground)] hover:text-[var(--primary-color)]">
            Codiezz
          </a>
        </div>
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[var(--foreground)] hover:text-[var(--primary-color)] transition duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>
        <button className="md:hidden text-[var(--foreground)]" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {isMobileMenuOpen && (
        <div className="mobile-menu md:hidden flex flex-col items-center space-y-4 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[var(--foreground)] hover:text-[var(--primary-color)] transition duration-200"
              onClick={toggleMobileMenu}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;