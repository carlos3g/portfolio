import { CONSENT_STORAGE_KEY } from "@/lib/analytics-config";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends a Google Analytics event. A no-op on the server or before gtag. */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
}

export function setUserProperties(properties: Params) {
  if (typeof window === "undefined") return;
  window.gtag?.("set", "user_properties", properties);
}

export type Consent = "granted" | "denied";

export function readConsent(): Consent | null {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function saveConsent(consent: Consent) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, consent);
  } catch {
    /* ignore quota/denied */
  }
  window.gtag?.("consent", "update", {
    ad_storage: consent,
    ad_user_data: consent,
    ad_personalization: consent,
    analytics_storage: consent,
  });
  track("consent_choice", { choice: consent });
}

/** Lets the footer reopen the cookie notice. */
export const OPEN_CONSENT_EVENT = "c3g:open-consent";
