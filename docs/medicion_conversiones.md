# Medición de conversiones

Eventos que el sitio empuja a la capa de datos (`dataLayer`) cuando existe un
contenedor de Google Tag Manager (`NEXT_PUBLIC_GTM_ID`) o GA4
(`NEXT_PUBLIC_GA_ID`). Sin ninguna de las dos variables, `gtagEvent()`
(`src/lib/analytics.ts`) no hace nada: no se inyecta ningún script nuevo.

| Evento | Se dispara cuando | Parámetros |
|--------|-------------------|------------|
| `form_submit_success` | La acción de servidor confirma que Formspree aceptó la consulta. | `form: "contacto"` |
| `whatsapp_click` | Clic en un enlace de WhatsApp. | `location`: `boton_flotante`, `footer`, `contacto_exito`, `contacto_error` |
| `phone_click` | Clic en el teléfono de la ficha de contacto. | `location: "contacto_ficha"` |
| `email_click` | Clic en el correo de la ficha de contacto o en el enlace de respaldo. | `location`: `contacto_ficha`, `contacto_exito`, `contacto_error` |

## Cómo activarlos en GTM

1. En el contenedor, crear un **activador** de tipo «Evento personalizado» por
   cada nombre (`form_submit_success`, `whatsapp_click`, `phone_click`,
   `email_click`).
2. Crear una **etiqueta** de GA4 «Evento» por cada uno, con el nombre del evento
   y los parámetros `form` / `location` como parámetros de evento.
3. Marcar `form_submit_success` como conversión en GA4 (Administrar → Eventos →
   Marcar como conversión). Las ventas cerradas no se pueden medir en el sitio:
   conviene importarlas desde el CRM o registrarlas como evento sin conexión.

## Notas

- `form_submit_success` se dispara con la respuesta del servidor, no con el clic:
  un envío rechazado (validación o fallo de Formspree) no cuenta como consulta.
- Los envíos descartados por el campo señuelo responden «éxito» al bot para no
  darle pistas, pero **no** llegan a Formspree; el evento de conversión sí se
  dispararía en el navegador del bot, algo irrelevante en la práctica.
- Los clics en `tel:` y `mailto:` no navegan a una página medible; por eso se
  registran como eventos.
