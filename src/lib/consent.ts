/**
 * Consentimiento de cookies y Consent Mode v2 de Google.
 *
 * Ley 21.719 (vigente desde el 1 de diciembre de 2026): la medición con Google
 * Analytics no se activa hasta que el visitante la acepte, y rechazarla tiene
 * que ser tan fácil como aceptarla. Antes de esto el contenedor de GA4 se
 * cargaba en todas las visitas y escribía cookies `_ga` sin preguntar.
 *
 * Cómo funciona:
 *   1. `CONSENT_DEFAULT_SCRIPT` se inyecta en el <head> ANTES de cualquier
 *      etiqueta de Google y deja las cuatro señales de Consent Mode v2 en
 *      «denied». Si el visitante ya eligió antes, las actualiza en el acto y
 *      deja constancia en el atributo `data-cookie-consent` de <html>.
 *   2. El CSS de `globals.css` muestra el banner solo mientras ese atributo
 *      vale `pending`, así que no aparece ni un instante para quien ya decidió.
 *   3. GA4 no se carga en absoluto hasta que hay un «granted»: no dependemos de
 *      que la etiqueta respete el modo denegado para no escribir cookies.
 *
 * La elección vive en localStorage y no en una cookie: así rechazar no deja
 * rastro en el navegador más allá de esa preferencia, y no hace falta
 * transmitirla al servidor (el sitio es estático).
 */

const CONSENT_STORAGE_KEY = 'boss-cookie-consent';

/**
 * Atributo de <html> que gobierna la visibilidad del banner. Lo escribe el
 * script de arranque antes del primer pintado y lo cambia cada decisión.
 */
export const CONSENT_ATTRIBUTE = 'data-cookie-consent';

/** Evento que se emite cuando el visitante cambia su elección. */
const CONSENT_CHANGE_EVENT = 'boss:consent-change';

/** Evento que pide volver a abrir el banner (enlace del pie de página). */
const CONSENT_OPEN_EVENT = 'boss:consent-open';

export type ConsentChoice = 'granted' | 'denied';

/**
 * Script de arranque del consentimiento.
 *
 * Tiene que ser un string en línea y no un componente de React: React lo
 * montaría después de hidratar, y para entonces gtag ya podría haber arrancado.
 * El CSP del sitio permite scripts en línea (`script-src 'self'
 * 'unsafe-inline'`), así que no necesita nonce.
 *
 * `functionality_storage` y `security_storage` quedan concedidos porque cubren
 * lo estrictamente necesario (preferencias de la interfaz y seguridad); las
 * cuatro señales que gobiernan la medición y la publicidad empiezan denegadas.
 *
 * Al restaurar una elección guardada solo se actualiza `analytics_storage`: si
 * aquí se copiara `stored` a las señales publicitarias, quien hubiera aceptado
 * llegaría a gtag con `ad_*` concedidas (`gcs=G111`) y Google podría usar sus
 * datos para personalizar anuncios, que es justo lo que la política descarta.
 */
export const CONSENT_DEFAULT_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted',
  wait_for_update: 500
});
(function () {
  var stored = null;
  try {
    stored = localStorage.getItem('${CONSENT_STORAGE_KEY}');
  } catch (e) {
    stored = null;
  }
  if (stored === 'granted' || stored === 'denied') {
    gtag('consent', 'update', {
      analytics_storage: stored
    });
  } else {
    stored = null;
  }
  document.documentElement.setAttribute('${CONSENT_ATTRIBUTE}', stored || 'pending');
})();
`;

/**
 * Elección guardada, o null si el visitante todavía no ha decidido.
 * Los valores desconocidos se tratan como «sin decidir»: un localStorage
 * corrupto no debe conceder nada.
 */
export function readConsent(): ConsentChoice | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return stored === 'granted' || stored === 'denied' ? stored : null;
  } catch {
    return null;
  }
}

/** ¿Hay consentimiento para la medición? Lo consultan los eventos de GA4. */
export function hasAnalyticsConsent(): boolean {
  return readConsent() === 'granted';
}

/** Pinta el estado del banner (lo lee el CSS de globals.css). */
function paintConsentAttribute(value: ConsentChoice | 'pending') {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute(CONSENT_ATTRIBUTE, value);
}

/**
 * Borra las cookies de medición que Google ya hubiera dejado.
 *
 * Desmontar GA4 y mandar `consent: update denied` impide que se sigan usando,
 * pero no elimina lo ya escrito: `_ga` (y su variante por contenedor
 * `_ga_<ID>`) y `_gid` tienen una vida de hasta dos años. Al retirar el
 * consentimiento tienen que desaparecer del navegador, no quedarse dormidas.
 *
 * Google las escribe con `domain=.dominio` o en el dominio exacto y con
 * `path=/`, así que se expiran todas las combinaciones posibles: si el dominio
 * no coincide, el navegador ignora la orden sin efectos secundarios.
 */
function deleteAnalyticsCookies() {
  if (typeof document === 'undefined') return;

  const prefixes = ['_ga', '_gid'];
  const domains = [''];
  const host = window.location.hostname;
  const isIp = /^\d+(\.\d+){3}$/.test(host);
  if (host && !isIp) {
    const parts = host.split('.');
    // Del más específico al más general: sub.dominio.cl → dominio.cl.
    for (let i = 0; i < parts.length - 1; i++) {
      const candidate = parts.slice(i).join('.');
      domains.push(candidate, `.${candidate}`);
    }
  }

  try {
    const cookies = document.cookie ? document.cookie.split(';') : [];
    for (const cookie of cookies) {
      const name = cookie.split('=')[0].trim();
      if (!prefixes.some((prefix) => name.startsWith(prefix))) continue;
      for (const domain of domains) {
        const domainAttr = domain ? `; domain=${domain}` : '';
        document.cookie = `${name}=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax${domainAttr}`;
      }
    }
  } catch {
    // Cookies bloqueadas por el navegador: no hay nada que borrar.
  }
}

/** Guarda la elección y avisa a quien esté escuchando. */
export function writeConsent(choice: ConsentChoice) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Sin localStorage (modo privado restrictivo) la preferencia dura la visita.
  }
  // Retirar el consentimiento incluye borrar lo que ya se hubiera medido.
  if (choice === 'denied') deleteAnalyticsCookies();
  paintConsentAttribute(choice);
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: choice }));
}

/**
 * Manda la nueva elección a gtag (Consent Mode v2).
 *
 * Solo se actualiza `analytics_storage`. Las tres señales publicitarias se
 * quedan en «denied» para siempre porque el sitio no hace publicidad ni
 * remarketing: concederlas al aceptar la medición permitiría a Google usar los
 * datos para personalizar anuncios, algo que la política de privacidad descarta
 * expresamente. Si algún día se hiciera remarketing hay que concederlas aquí y
 * actualizar la política.
 */
export function updateGtagConsent(choice: ConsentChoice) {
  if (typeof window === 'undefined') return;
  window.gtag?.('consent', 'update', {
    analytics_storage: choice,
  });
}

/** Vuelve a abrir el banner (enlace «Preferencias de cookies» del pie). */
export function openConsentSettings() {
  if (typeof window === 'undefined') return;
  paintConsentAttribute('pending');
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}

/**
 * Puente con `useSyncExternalStore`: GA4 se monta con la elección guardada sin
 * pasar por un `useState` dentro de un efecto (que además provocaría un
 * parpadeo de hidratación).
 */
export function subscribeConsentStore(onStoreChange: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
  window.addEventListener(CONSENT_OPEN_EVENT, onStoreChange);
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
    window.removeEventListener(CONSENT_OPEN_EVENT, onStoreChange);
  };
}

export function getConsentSnapshot(): ConsentChoice | null {
  return readConsent();
}

/** En el servidor no hay elección: GA4 nunca se renderiza en el HTML estático. */
export function getConsentServerSnapshot(): ConsentChoice | null {
  return null;
}
