import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useYandexMetrika = () => {
  const location = useLocation();

  useEffect(() => {
    // Check if Yandex.Metrika is loaded
    if (typeof window !== 'undefined' && (window as any).ym) {
      // Track page view on route change
      (window as any).ym(104933374, 'hit', window.location.href, {
        title: document.title,
      });
    }
  }, [location]);
};
