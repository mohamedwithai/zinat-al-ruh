// Thin wrapper around GA4's gtag so components can report leads without
// caring whether analytics loaded (ad blockers, slow networks, dev builds).
type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', event, params);
}

/** Prefilled WhatsApp link, optionally naming the service the visitor was looking at. */
export function whatsappHref(service?: string) {
  const text = service
    ? `Hi Zinat Al Ruh, I'm interested in ${service}. Could we discuss my project?`
    : "Hi Zinat Al Ruh, I'd like to discuss an interior project.";
  return `https://wa.me/971585258199?text=${encodeURIComponent(text)}`;
}
