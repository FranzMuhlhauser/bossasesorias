"use client";

import { gtagEvent } from "@/lib/analytics";

type ContactEvent = "whatsapp_click" | "phone_click" | "email_click";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: ContactEvent;
  /** Dónde estaba el enlace, para separar los clics en el informe. */
  location: string;
};

/**
 * Enlace de contacto que registra el clic antes de navegar. Sin contenedor de
 * GTM/GA, `gtagEvent` no hace nada; ver docs/medicion_conversiones.md.
 */
export function TrackedContactLink({ event, location, onClick, ...props }: Props) {
  return (
    <a
      {...props}
      onClick={(e) => {
        gtagEvent(event, { location });
        onClick?.(e);
      }}
    />
  );
}
