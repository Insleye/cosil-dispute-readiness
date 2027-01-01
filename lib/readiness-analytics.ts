export type ReadinessEvent = "readiness_visit" | "readiness_start" | "readiness_complete" | "readiness_booking_click" | "readiness_enquiry_click";
export const READINESS_ANALYTICS_CONSENT = "cosil_readiness_statistics";
export const COSIL_GOOGLE_TAG = "G-Z7KTLQEG5S";
declare global {
  interface Window { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[]; }
}
export function trackReadinessEvent(name: ReadinessEvent) {
  try {
    if (localStorage.getItem(READINESS_ANALYTICS_CONSENT) !== "allow" || !window.gtag) return;
    window.gtag("event", name, { send_to: COSIL_GOOGLE_TAG, event_category: "readiness", page_location: "https://readiness.cosilsolutions.co.uk/" });
  } catch { /* Statistics must never prevent access. */ }
}

