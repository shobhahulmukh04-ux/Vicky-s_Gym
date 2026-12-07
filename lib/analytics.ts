'use client';

export type AnalyticsEventName =
  | 'cta_click'
  | 'whatsapp_click'
  | 'call_click'
  | 'directions_click'
  | 'pricing_view'
  | 'book_trial_start'
  | 'book_trial_submit'
  | 'generate_lead'
  | 'form_error'
  | 'gallery_open'
  | 'dossier_page_flip'
  | 'offer_shatter_unlock'
  | 'forge_camera_view'
  | 'forge_weight_select'
  | 'concierge_drawer_open'
  | 'free_trial_submit'
  | 'gallery_plate_inspect';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Safe GA4 / GTM analytics event dispatcher.
 * Stubbed as a zero-network no-op in demo mode while pushing to dataLayer if present.
 */
export function trackEvent(
  event: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag !== 'function') {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtagFallback(...args: unknown[]) {
        window.dataLayer?.push({ event: 'gtag_stub', args });
      };
    }
    window.gtag('event', event, params);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
  } catch {
    // Analytics must never interrupt user interactions.
  }
}
