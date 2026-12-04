'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function NavigationProgress() {
  const pathname = usePathname();
  const [navigating, setNavigating] = useState(false);

  // Stop bar when route changes
  useEffect(() => {
    Promise.resolve().then(() => setNavigating(false));
  }, [pathname]);

  // Show slim progress bar immediately when user clicks an internal link
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href]') as HTMLAnchorElement | null;
      if (!target) return;
      if (target.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = target.getAttribute('href') || '';
      if (!href.startsWith('/dashboard')) return;
      const targetPath = href.split('?')[0];
      if (targetPath && targetPath !== pathname) {
        setNavigating(true);
      }
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [pathname]);

  // Safety timeout in case navigation is aborted or identical route
  useEffect(() => {
    if (!navigating) return;
    const t = setTimeout(() => setNavigating(false), 3500);
    return () => clearTimeout(t);
  }, [navigating]);

  if (!navigating) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[99999] h-[3px] bg-transparent pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div className="h-full bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400 animate-[navBar_1s_ease-in-out_infinite]" style={{ width: '65%' }} />
      <style>{`@keyframes navBar { 0% { transform: translateX(-100%); } 50% { transform: translateX(40%); } 100% { transform: translateX(180%); } }`}</style>
    </div>
  );
}
