import { hasAnalyticsConsent } from '@/lib/consent';

declare global {
  interface Window {
    gtag?: (command: string, action: string, params?: Record<string, unknown>) => void;
    dataLayer?: unknown[];
  }
}

export function gtagEvent(action: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  // Sin consentimiento no se envía nada, ni por gtag ni por dataLayer. Importa
  // porque gtag existe desde el <head> (es el stub de Consent Mode): sin este
  // filtro, los eventos de quien rechazó quedarían encolados y se enviarían en
  // cuanto aceptara más tarde.
  if (!hasAnalyticsConsent()) return;
  // Prefer gtag, fallback to dataLayer push for GTM
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', action, params);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: action, ...params });
    }
  } catch {
    // swallow errors; analytics should not break UX
  }
}

/**
 * Vista de página para las navegaciones del cliente.
 *
 * GA4 no envía `page_view` solo al cambiar de ruta en una SPA: hay que
 * emitirlo. Se mandan `page_location` y `page_title`, que son los parámetros
 * que GA4 lee; `page_path` es de Universal Analytics y GA4 lo ignora.
 */
export function pageview() {
  if (typeof window === 'undefined') return;
  if (!hasAnalyticsConsent()) return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  } catch {
    // ignore
  }
}
