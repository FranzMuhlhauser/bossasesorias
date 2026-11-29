'use client';

import { GoogleAnalytics } from '@next/third-parties/google';
import { useSyncExternalStore } from 'react';

import {
  getConsentServerSnapshot,
  getConsentSnapshot,
  subscribeConsentStore,
} from '@/lib/consent';

/**
 * Carga GA4 solo cuando hay consentimiento.
 *
 * `GoogleAnalytics` de @next/third-parties inyecta gtag.js al montar, así que
 * tiene que montarse después de la decisión y no antes: con Consent Mode v2 en
 * «denied» Google no escribe cookies `_ga`, pero el script de medición seguiría
 * descargándose en cada visita, que es justo lo que la Ley 21.719 pide no hacer
 * sin consentimiento.
 *
 * `useSyncExternalStore` lee la elección de localStorage sin pasar por un
 * `useState` dentro de un efecto, y usa la instantánea del servidor (null)
 * durante la hidratación, así que no hay desajuste ni parpadeo.
 *
 * Como el componente se monta tras aceptar, GA4 envía el primer `page_view` con
 * la URL actual; las navegaciones siguientes las sigue midiendo
 * `AnalyticsProvider`.
 */
export function ConsentGoogleAnalytics({ gaId }: { gaId: string }) {
  const consent = useSyncExternalStore(
    subscribeConsentStore,
    getConsentSnapshot,
    getConsentServerSnapshot,
  );

  if (consent !== 'granted') return null;
  return <GoogleAnalytics gaId={gaId} />;
}
