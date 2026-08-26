declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackHomeCta(
  action: string,
  label?: string,
  category = "homepage",
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", action, {
    event_category: category,
    event_label: label,
  });
}
