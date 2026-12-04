'use client';

import { useEffect } from 'react';

export default function DeferredTablerCSS() {
  useEffect(() => {
    const href = 'https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.10.0/tabler-icons.min.css';
    if (document.querySelector(`link[href="${href}"]`)) return;

    const timer = setTimeout(() => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  return null;
}
