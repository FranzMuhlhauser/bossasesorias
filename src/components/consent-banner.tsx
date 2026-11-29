'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  openConsentSettings,
  updateGtagConsent,
  writeConsent,
  type ConsentChoice,
} from '@/lib/consent';

/**
 * Banner de cookies con Consent Mode v2.
 *
 * Reglas que cumple, y que conviene no romper:
 *   - Aceptar y rechazar son dos botones del mismo tamaño y a la misma altura.
 *     Nada de «Aceptar» grande y «Rechazar» en un enlace gris: la ley pide que
 *     retirar el consentimiento sea tan fácil como darlo.
 *   - El banner NO bloquea el contenido: el sitio funciona igual sin decidir.
 *     Mientras no haya elección, GA4 simplemente no se carga.
 *   - La visibilidad la decide el CSS a partir del atributo
 *     `data-cookie-consent` de <html>, que escribe el script de arranque antes
 *     del primer pintado. Sin estado de React no hay parpadeo para quien ya
 *     eligió, y el HTML del banner puede ser estático.
 */
export function ConsentBanner() {
  function decide(choice: ConsentChoice) {
    writeConsent(choice);
    updateGtagConsent(choice);
  }

  return (
    <div
      id="consent-banner"
      role="dialog"
      aria-labelledby="consent-title"
      aria-describedby="consent-description"
      className="fixed inset-x-0 bottom-0 z-[100] p-4 sm:p-6"
    >
      <div className="mx-auto max-w-[720px] rounded-lg border border-border bg-card p-5 shadow-xl sm:p-6">
        <h2 id="consent-title" className="text-lg font-semibold text-primary">
          Cookies y medición
        </h2>
        <p id="consent-description" className="mt-2 text-sm text-muted-foreground">
          Usamos Google Analytics para saber qué páginas se leen y qué contenidos
          sirven. Solo se activa si aceptas; si rechazas, el sitio funciona igual.
          Puedes cambiar la decisión cuando quieras en «Preferencias de cookies»,
          al pie de página. El detalle está en la{' '}
          <Link
            href="/politica-de-privacidad"
            className="underline underline-offset-2 hover:text-accent"
          >
            política de privacidad
          </Link>
          .
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Button
            type="button"
            onClick={() => decide('granted')}
            className="flex-1 font-semibold"
          >
            Aceptar cookies
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => decide('denied')}
            className="flex-1 font-semibold"
          >
            Rechazar
          </Button>
        </div>
      </div>
    </div>
  );
}

/**
 * Enlace del pie de página para revisar la elección. Sin esto, quien aceptó y
 * luego cambia de idea no tendría forma de retirar el consentimiento.
 */
export function ConsentSettingsButton() {
  return (
    <button
      type="button"
      onClick={openConsentSettings}
      className="text-sm underline underline-offset-2 hover:text-accent transition-colors"
    >
      Preferencias de cookies
    </button>
  );
}
