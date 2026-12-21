import { track as vercelTrack } from '@vercel/analytics';

type EventProps = Record<string, string | number | boolean | null | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, properties?: EventProps) {
  if (typeof window === 'undefined') return;

  try {
    vercelTrack(eventName, properties);
  } catch {
    // Analytics must never interrupt user flow
  }

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, properties || {});
    }
  } catch {
    // Analytics must never interrupt user flow
  }
}
