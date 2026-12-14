type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

/** Send a GA4 event. No-op when GA isn't loaded (dev, ad blockers). */
export function trackEvent(name: string, params: Record<string, string> = {}) {
  (window as GtagWindow).gtag?.("event", name, params);
}
