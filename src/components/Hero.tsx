import React from 'react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

export const Hero: React.FC = () => {
  const { scrollToSection } = useSmoothScroll();

  const handleExploreWork = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection('work');
  };

  const handleViewResume = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open('/images/assets/Lokesh Ganapathi.pdf', '_blank');
  };

  return (
    <div className="hero-gradient relative">
      <div className="hero-background"></div>
      
      <div className="hero-layout flex relative z-10">
        {/* Left Column: Content */}
        <div className="hero-content flex flex-col justify-center w-full desktop:w-1/2 desktop:pr-8">
          {/* Product Management Label with Accent Line */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '18px',
            flexWrap: 'wrap',
            width: '100%'
          }}>
            <span style={{
              fontSize: 'clamp(11px, 2vw, 12px)',
              fontWeight: 500,
              letterSpacing: 'clamp(0.5px, 0.5vw, 2px)',
              color: '#d1d5db',
              textTransform: 'uppercase'
            }} className="desktop:whitespace-nowrap">
              PRODUCT MANAGEMENT • STRATEGY • EXECUTION
            </span>
            <div style={{
              width: 'clamp(50px, 12vw, 80px)',
              height: '2px',
              background: 'linear-gradient(to right, #ff6b35, rgba(255, 107, 53, 0))',
              boxShadow: '0 0 15px rgba(255, 107, 53, 0.8)',
              flexShrink: 0
            }}></div>
          </div>

          {/* Main Heading */}
          <h1 className="font-bold leading-tight mb-2 md:mb-3 desktop:mb-4">
            <span className="text-white">TURNING<br />
            PROBLEMS INTO<br /></span>
            <span className="text-neon-orange">PRODUCTS.</span>
          </h1>

          {/* Subheading */}
          <p className="text-gray-300 mb-4 md:mb-5 desktop:mb-6 leading-relaxed max-w-lg">
            I build user-centric, business-driven and impactful products through research, strategy and execution.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-3 md:gap-4 flex-wrap">
            <button onClick={handleExploreWork} className="btn-primary">
              Explore Case Studies ↗
            </button>
            <button onClick={handleViewResume} className="btn-secondary">
              ▶ View Resume
            </button>
          </div>
        </div>

        {/* Desktop: Right Column with Portrait */}
        <div className="hidden desktop:flex desktop:w-1/2 desktop:items-center desktop:justify-end desktop:pr-12 desktop:flex-shrink-0 desktop:relative">
          {/* Floating Droplet Accent - Upper Right */}
          <div 
            className="absolute w-10 h-14 opacity-75 -top-4 -right-4 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at 35% 25%, rgba(255, 107, 53, 0.95), rgba(204, 85, 0, 0.75))',
              borderRadius: '70% 30% 55% 45% / 60% 50% 50% 40%',
              filter: 'drop-shadow(0 0 16px rgba(255, 107, 53, 0.7))',
              animation: 'float 3.5s ease-in-out infinite'
            }}
          />

          {/* Portrait */}
          <div className="hero-portrait flex-shrink-0 relative z-10">
            <div className="profile-shape">
              <img 
                src="/images/profile-photo.png" 
                alt="Profile" 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
