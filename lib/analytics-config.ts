// Plain module (no "use client"): the server layout inlines these values into
// a <script>, which a client module's exports would not survive.

export const GA_ID = "G-MVVG4R41HS";

/** Stores "granted" or "denied" once the visitor answers the cookie notice. */
export const CONSENT_STORAGE_KEY = "c3g-consent";

/**
 * Where analytics cookies wait for consent: Brazil (LGPD), the EEA, the UK and
 * Switzerland. Everywhere else Google Analytics collects fully from the start.
 */
export const CONSENT_REGIONS = [
  "BR", "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE",
  "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO",
  "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
];

/**
 * Runs in <head> before gtag.js loads, so Consent Mode v2 has its defaults
 * when Google Analytics starts. In consent regions it sends cookieless pings
 * until the visitor accepts; a stored answer is applied right away.
 */
export const consentBootScript = `(()=>{window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};var g='granted',d='denied';gtag('consent','default',{ad_storage:g,ad_user_data:g,ad_personalization:g,analytics_storage:g});gtag('consent','default',{ad_storage:d,ad_user_data:d,ad_personalization:d,analytics_storage:d,wait_for_update:500,region:${JSON.stringify(CONSENT_REGIONS)}});gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);try{var c=localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)});if(c===g||c===d)gtag('consent','update',{ad_storage:c,ad_user_data:c,ad_personalization:c,analytics_storage:c})}catch(e){}})();`;
