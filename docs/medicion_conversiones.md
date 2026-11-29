# Medición de conversiones

Eventos que el sitio empuja a la capa de datos (`dataLayer`) cuando existe un
contenedor de Google Tag Manager (`NEXT_PUBLIC_GTM_ID`) o GA4
(`NEXT_PUBLIC_GA_ID`). Sin ninguna de las dos variables, `gtagEvent()`
(`src/lib/analytics.ts`) no hace nada: no se inyecta ningún script nuevo.

## Configuración activa

La medición se hace **con GA4 directo**, sin contenedor de GTM:

| Qué | Valor |
|---|---|
| Variable en Vercel | `NEXT_PUBLIC_GA_ID` (targets `production` y `preview`, tipo `plain`) |
| Valor | `G-BGV2NFRYG5` |
| Propiedad | `boss-asesoras-web` (`properties/499202376`) |
| Dónde se monta | `layout.tsx`, con `GoogleAnalytics` de `@next/third-parties/google` |
| Eventos clave | **pendientes**: `form_submit_success` (ONCE_PER_EVENT) y `whatsapp_click` (ONCE_PER_SESSION) |

`NEXT_PUBLIC_*` se hornea en build: cambiar el valor exige redesplegar.

### Vistas de página

`GoogleAnalytics` ya envía el `page_view` de la carga inicial. `AnalyticsProvider`
solo emite los de las **navegaciones del cliente** (GA4 con gtag no los captura
solo) y usa `page_location` / `page_title`; `page_path` es de Universal Analytics
y GA4 lo ignora.

### Eventos clave (pendiente, 2 minutos en la UI)

La API de administración no aceptó la creación de eventos clave con el scope
actual de la conexión (`ACCESS_TOKEN_SCOPE_INSUFFICIENT`). Se marcan a mano en
GA4, una vez que los eventos hayan llegado al menos una vez:

1. GA4 → **Administrar** → **Eventos**.
2. En `form_submit_success`, activar **Marcar como evento clave**.
3. Repetir con `whatsapp_click`.

`phone_click` y `email_click` se dejan como eventos normales para no inflar el
número de conversiones.

### Cómo comprobar que llegan

1. Abrir el sitio en producción y mirar GA4 → Informes → **Tiempo real**
   (o la API: `runRealtimeReport` sobre `properties/499202376`).
2. Cargar una página: debe aparecer **un** `page_view`, no dos.
3. Navegar a otra página desde el menú: debe aparecer un `page_view` nuevo.
4. Enviar el formulario y pulsar el botón de WhatsApp: `form_submit_success` y
   `whatsapp_click`.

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
