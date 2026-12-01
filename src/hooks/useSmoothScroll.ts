import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

export const useSmoothScroll = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToElement = useCallback((elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      const headerHeight = 80; // Account for fixed header height
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  }, []);

  const scrollToSection = useCallback((elementId: string) => {
    // If we're on the landing page, just scroll
    if (location.pathname === '/') {
      scrollToElement(elementId);
    } else {
      // Navigate to landing page, then scroll
      navigate('/');
      // Use setTimeout to ensure navigation completes before scrolling
      setTimeout(() => {
        scrollToElement(elementId);
      }, 100);
    }
  }, [location.pathname, navigate, scrollToElement]);

  return { scrollToSection, scrollToElement };
};
