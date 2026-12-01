import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Custom hook to scroll to the top of the page when the route changes.
 * This ensures that when navigating to a case study page, the hero section
 * appears at the top of the viewport.
 */
export const useScrollToTop = (): void => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top immediately on route change
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto', // 'auto' for instant scroll, no animation
    });
  }, [pathname]);
};
