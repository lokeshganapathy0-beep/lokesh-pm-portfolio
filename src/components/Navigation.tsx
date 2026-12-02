import React, { useState } from 'react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollToSection } = useSmoothScroll();

  const handleWorkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection('work');
    setIsOpen(false);
  };

  const handleAboutClick = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection('about');
    setIsOpen(false);
  };

  const handleResumeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open('/images/assets/Lokesh Ganapathi.pdf', '_blank');
  };

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection('contact');
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 lg:px-16 py-[10px] md:py-[14px] bg-deep-black bg-opacity-90 backdrop-blur-md border-b border-gray-900">
      <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
        {/* Logo */}
        <a href="/" className="font-bold whitespace-nowrap hover:opacity-80 transition-opacity" title="Go to home" style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(18px, 4vw, 24px)', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}>
          LOKESH GANAPATHI<span className="text-neon-orange">●</span>
        </a>

        {/* Menu Button (Mobile) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-neon-orange"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          <a href="#work" onClick={handleWorkClick} className="text-gray-300 hover:text-neon-orange transition font-semibold" style={{ fontSize: 'clamp(14px, 2.5vw, 17px)', fontFamily: "'Poppins', sans-serif" }}>
            Case Studies
          </a>
          <a href="#about" onClick={handleAboutClick} className="text-gray-300 hover:text-neon-orange transition font-semibold" style={{ fontSize: 'clamp(14px, 2.5vw, 17px)', fontFamily: "'Poppins', sans-serif" }}>
            About
          </a>
          <a href="#resume" onClick={handleResumeClick} className="text-gray-300 hover:text-neon-orange transition font-semibold" style={{ fontSize: 'clamp(14px, 2.5vw, 17px)', fontFamily: "'Poppins', sans-serif" }}>
            Resume
          </a>
        </div>

        {/* Contact Button */}
        <button onClick={handleContactClick} className="transition-all duration-300" style={{ width: '150px', height: '40px', borderRadius: '9999px', border: '2px solid #C94B00', backgroundColor: '#351306', paddingLeft: '18px', paddingRight: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '13px', fontWeight: 600, fontFamily: "'Poppins', sans-serif" }}>
          <span style={{ color: '#FFFFFF' }}>Contact</span>
          <span style={{ color: '#FFFFFF', fontSize: '13px' }}>↗</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 pb-4 border-t border-gray-900">
          <a href="#work" onClick={handleWorkClick} className="block py-2 text-gray-300 hover:text-neon-orange transition text-sm">
            Case Studies
          </a>
          <a href="#about" onClick={handleAboutClick} className="block py-2 text-gray-300 hover:text-neon-orange transition text-sm">
            About
          </a>
          <a href="#resume" onClick={handleResumeClick} className="block py-2 text-gray-300 hover:text-neon-orange transition text-sm">
            Resume
          </a>
        </div>
      )}
    </nav>
  );
};
