import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="footer-container">
      {/* Top border line */}
      <div className="footer-top-line"></div>

      {/* Main footer content */}
      <div className="footer-content">
        {/* LEFT: Headline */}
        <div className="footer-group footer-group-left">
          <h2 className="footer-headline">
            <span className="footer-headline-line">Let's Build</span>
            <span className="footer-headline-line">Something <span className="footer-meaningful">Meaningful.</span></span>
          </h2>
        </div>

        {/* LEFT-CENTER separator */}
        <div className="footer-separator"></div>

        {/* CENTER: Description */}
        <div className="footer-group footer-group-center">
          <p className="footer-description">
            Open to Product Manager, Associate Product Manager and Product Owner opportunities.
          </p>
        </div>

        {/* CENTER-RIGHT separator */}
        <div className="footer-separator"></div>

        {/* RIGHT: Contact Links - 2x2 Grid Layout */}
        <div className="footer-group footer-group-right">
          {/* Contact Grid Container - FIXED 2-COLUMN GRID */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            columnGap: '32px',
            rowGap: '24px',
            width: '100%'
          }}>
            {/* Row 1, Col 1: Email */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <svg 
                viewBox="0 0 18 18" 
                width="18" 
                height="18" 
                fill="none" 
                stroke="#FF642D" 
                strokeWidth="1.5"
                style={{ flexShrink: 0 }}
              >
                <rect x="1.5" y="3" width="15" height="12" rx="1.5" />
                <path d="M1.5 3L9 9L16.5 3" />
              </svg>
              <a 
                href="mailto:lokimithrann@gmail.com"
                style={{
                  fontSize: '0.9rem',
                  color: '#FFFFFF',
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FF642D';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#FFFFFF';
                }}
              >
                lokimithrann@gmail.com
              </a>
            </div>

            {/* Row 1, Col 2: Phone Number */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <svg 
                viewBox="0 0 18 18" 
                width="18" 
                height="18" 
                fill="none" 
                stroke="#FF642D" 
                strokeWidth="1.5"
                style={{ flexShrink: 0 }}
              >
                <path d="M15.75 11.25v3c0 1.5-1.125 2.25-2.25 2.25-6.75 0-12-5.25-12-12 0-1.125 0.75-2.25 2.25-2.25h3l0.75 2.25-1.5 1.5c0.75 2.25 2.25 3.75 4.5 4.5l1.5-1.5 2.25 0.75z" />
              </svg>
              <a 
                href="tel:+917708533625"
                style={{
                  fontSize: '0.9rem',
                  color: '#FFFFFF',
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FF642D';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#FFFFFF';
                }}
              >
                +91 77085 33625
              </a>
            </div>

            {/* Row 2, Col 1: LinkedIn */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <svg 
                viewBox="0 0 18 18" 
                width="18" 
                height="18" 
                fill="#FF642D"
                style={{ flexShrink: 0 }}
              >
                <path d="M16.5 0H1.5C0.675 0 0 0.675 0 1.5v15C0 17.325 0.675 18 1.5 18h15c0.825 0 1.5-0.675 1.5-1.5v-15C18 0.675 17.325 0 16.5 0zM5.25 15.75h-3v-9h3v9zm-1.5-10.26c-0.825 0-1.5-0.675-1.5-1.5s0.675-1.5 1.5-1.5 1.5 0.675 1.5 1.5-0.675 1.5-1.5 1.5zM15.75 15.75h-3v-4.5c0-2.25-3-2.1-3 0v4.5h-3v-9h3v1.35c1.05-1.95 6-2.1 6 1.85v6.3z" />
              </svg>
              <a 
                href="https://www.linkedin.com/in/lokesh-ganapathi-06aa3a206/" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  fontSize: '0.9rem',
                  color: '#FFFFFF',
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FF642D';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#FFFFFF';
                }}
              >
                LinkedIn
              </a>
            </div>

            {/* Row 2, Col 2: Behance */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span 
                style={{ 
                  fontSize: '14px', 
                  fontWeight: 'bold',
                  color: '#FF642D',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  width: '18px',
                  height: '18px'
                }}
              >
                Bē
              </span>
              <a 
                href="https://www.behance.net/lokeshg11" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  fontSize: '0.9rem',
                  color: '#FFFFFF',
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FF642D';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#FFFFFF';
                }}
              >
                Behance
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright line */}
      <div className="footer-copyright">
        <p className="footer-copyright-text">
          © 2026 Lokesh Ganapathi. Designed & built with intention.
        </p>
      </div>

      {/* Background gradient glow effect */}
      <div className="footer-glow footer-glow-left"></div>
      <div className="footer-glow footer-glow-right"></div>
    </footer>
  );
};
