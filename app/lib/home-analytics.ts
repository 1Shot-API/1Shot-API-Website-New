declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackHomeCta(action: string, label?: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", action, {
    event_category: "homepage",
    event_label: label,
  });
}
