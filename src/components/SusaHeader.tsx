import React, { useState } from 'react';

export const SusaHeader: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="susa-header">
      <div className="susa-header-container">
        {/* Logo */}
        <div className="susa-header-logo">
          <span>LOKESH GANAPATHY</span>
          <span className="susa-logo-dot">●</span>
        </div>

        {/* Menu Button (Mobile) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="susa-header-menu-button"
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>

        {/* Desktop Menu */}
        <nav className="susa-header-nav">
          <a href="#work" className="susa-header-link">Work</a>
          <a href="#about" className="susa-header-link">About</a>
          <a href="/images/assets/Lokesh Ganapathi.pdf" download className="susa-header-link">Resume</a>
        </nav>

        {/* Contact Button */}
        <button className="susa-header-contact">
          <span>Contact</span>
          <span className="susa-header-arrow">↗</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="susa-header-mobile-menu">
          <a href="#work" className="susa-header-mobile-link" onClick={closeMenu}>Work</a>
          <a href="#about" className="susa-header-mobile-link" onClick={closeMenu}>About</a>
          <a href="/images/assets/Lokesh Ganapathi.pdf" download className="susa-header-mobile-link" onClick={closeMenu}>Resume</a>
        </div>
      )}
    </header>
  );
};
