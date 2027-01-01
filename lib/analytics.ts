export const GA_MEASUREMENT_ID = "G-0NS73E455B";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

type ConsentValue = "granted" | "denied";

// Google's tags only read commands pushed as an `arguments` object. A plain
// array is silently ignored, so this must stay a regular function.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function updateConsent(value: ConsentValue) {
  gtag("consent", "update", {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  });
}

/** Records a successful enquiry. Never pass names, emails or message text. */
export function trackLead(formName: string) {
  gtag("event", "generate_lead", { form_name: formName });
}
