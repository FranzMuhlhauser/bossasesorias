# BOSS Asesorías — Registro de trabajo SEO, GEO y medición

## Resumen ejecutivo

El sitio `www.bossasesorias.cl` (Next.js 16, App Router, Vercel) ha pasado por una tanda de trabajo centrada en tres frentes: **metadatos y datos estructurados**, **contenido nuevo y actualidad**, y **medición/privacidad**. El documento se lee contra `main`: Vercel despliega en cada push, así que producción sirve siempre el último commit de esa rama y aquí no se apunta un deploy concreto. Los commits que se citan son el trabajo hecho, cada uno con su fecha, no necesariamente lo que está sirviendo producción en este momento.

Reglas que se respetaron en todo el trabajo:

- **No inventar datos.** Solo fuentes verificables o información ya publicada por el sitio. Lo que depende del cliente no se publica: se omite del texto y queda anotado en este registro.
- **No cambiar URLs existentes ni el diseño.** Ningún rediseño, ninguna ruta nueva que sustituya a otra.
- **Sin dependencias nuevas.** Todo se resolvió con lo que ya tenía el proyecto.
- **Push y deploy solo con autorización explícita.**

## Cronología de commits

| Commit | Fecha | Qué hace y por qué |
|---|---|---|
| `d228f65` | 26 nov 21:39 | Muestra las FAQ de las tres páginas de servicio y alinea su JSON-LD: el texto de las FAQ existía solo en el dato estructurado, no en el HTML. |
| `b07894d` | 28 nov 14:12 | Declara Open Graph y Twitter propios en cada página, en vez de heredar los genéricos del layout. |
| `9cdc8e9` | 28 nov 14:13 | Elimina la meta keywords de todas las páginas (Google la ignora desde 2009 y delataba el resto de términos). |
| `8e44df8` | 28 nov 14:18 | Corrige el `alt` de las imágenes sociales de la portada. |
| `6d5ec17` | 28 nov 14:18 | Quita el plazo de «24 horas» del contacto (no estaba respaldado) y deja el TODO para que el cliente lo defina. |
| `56b07fe` | 28 nov 14:19 | Precisa el alcance de la atención en el bloque de contacto de la portada (remoto a todo Chile + presencial en Valparaíso). |
| `b5cd33b` | 28 nov 14:23 | Depura las FAQ de las tres páginas de servicio a lo que está realmente publicado. |
| `e25aa9a` | 28 nov 14:25 | Blinda el campo señuelo del formulario para que no se vea si el CSS no carga. |
| `1435dc6` | 28 nov 20:44 | Actualiza la lista de Bienestar y arregla los botones de `/soluciones`. |
| `ec86901` | 28 nov 20:55 | Unifica los nombres de los servicios de Bienestar en todo el sitio (menú, tarjetas, JSON-LD, `llms.txt`). |
| `481292c` | 28 nov 22:28 | Activa GA4 directo y evita el `page_view` duplicado con GTM. |
| `fef34e5` | 28 nov 22:30 | Deja constancia de que los eventos clave se marcan en la UI de GA4 (la API no permite crearlos con el token disponible). |
| `c3ad130` | 28 nov 23:20 | Reescribe los snippets de los dos artículos que recibían impresiones sin clics. |
| `7558ec5` | 28 nov 23:23 | Reescribe los snippets de contacto y áreas y borra metadatos muertos. |
| `f797fb6` | 29 nov 00:11 | El banner de consentimiento pasa a controlar la medición: sin aceptación no se carga GA4, y al retirar el consentimiento se borran las cookies. |
| `865603e` | 29 nov 00:11 | Quita de la tarjeta de IA la promesa de «casos de éxito» que el artículo no contiene. |
| `b709f71` | 29 nov 10:43 | Al aceptar se concede `analytics_storage` y nada más: no se declara publicidad que no existe. |
| `1865fa9` | 29 nov 10:43 | Publica la política de privacidad con `noindex` mientras queden datos por validar. |
| `4229635` | 29 nov 10:47 | Restaura la elección guardada sin conceder publicidad de más. |
| `9348047` | 29 nov 10:50 | Aclara cómo se leen las marcas `[VALIDAR]` dentro de la política. |
| `79b543d` | 29 nov 11:26 | Ajusta tres descripciones al corte de Google (~155–160 caracteres). |
| `9dcdf0a` | 29 nov 12:20 | Ajusta dos títulos a la plantilla «%s \| BOSS». |
| `3ed6fb2` | 29 nov 16:42 | Corrige la miga duplicada y el `BlogPosting` de la portada. |
| `0063922` | 29 nov 17:35 | Renueva las noticias de portada, publica cuatro artículos nuevos y arregla el dev local. |
| `bfdfb0c` | 29 nov 17:54 | Alinea el JSON-LD con lo que se ve en la página (puntos 3–8 de la auditoría). |
| `bce24a7` | 29 nov 19:17 | Cierra el borrador `fiscalizaciones-dt`: en producción la URL responde 404 real, mientras que en `next dev` y en las previews sigue accesible con `noindex` para que el cliente lo revise. La regla queda escrita en `AGENTS.md`. |
| `31e7344` | 29 nov 19:18 | Diferencia `/soluciones/capacitaciones` de las otras páginas de solución y la enlaza desde la portada, el sitemap y `llms.txt`: era la única rastreada y sin indexar por solapamiento con sus vecinas. |
| `550e5cc` | 29 nov 19:18 | Añade `ContactPage` a `/contacto`, `CollectionPage` a `/soluciones` y al índice del blog, y completa `Organization` con `image` y un `contactPoint`. Los nodos nuevos se enlazan por `@id` con el `@graph` del layout en vez de repetir la empresa o el sitio. |
| `21e27b8` | 29 nov 20:16 | Devuelve a Cultura y Desarrollo su identidad propia y quita la promesa de capacitaciones en la portada, `/soluciones` y `llms.txt`. |
| `95934c0` | 29 nov 20:46 | Evita el desbordamiento horizontal a 320 px: el botón común no encogía dentro de las tarjetas y `/empresa/areas` se salía del ancho del móvil. |
| `bf99d03` | 29 nov 20:56 | Da aire a los botones de dos líneas y encaja el menú de WhatsApp: el popover se salía por la derecha en un teléfono de 320 px. |
| `f163988` | 29 nov 21:28 | Saca de `/politica-de-privacidad` las marcas `[VALIDAR]` y las notas internas que las acompañaban: lo que falta se omite del texto en vez de anunciarse, y la página sigue con `noindex`. |
| `027e277` | 29 nov 21:42 | Añade este registro al repositorio, para que el trabajo hecho y los pendientes del cliente queden versionados junto al código. |
| `f8c8ba2` | 29 nov 21:42 | Actualiza la fecha de revisión de la política a «30 de noviembre de 2026» tras el cambio anterior. |
| `9737089` | 29 nov 21:43 | Pone al día este registro con el estado real de la política y de los commits ya desplegados. |

## Qué cambió en el código

### Datos estructurados (JSON-LD)

Se renderizan con una etiqueta `<script type="application/ld+json">` normal dentro de un componente de servidor, nunca con `<Script>` de `next/script`: esa forma los inyecta en el cliente, y los rastreadores de IA (GPTBot, ClaudeBot, PerplexityBot) no ejecutan JavaScript.

El commit `bfdfb0c` corrigió seis desajustes señalados por la auditoría:

- **HowTo sin pasos visibles** — se eliminó el bloque de las cuatro páginas de `/soluciones`. Google solo admite `HowTo` si los pasos están en el HTML, y añadirlos habría cambiado el diseño. Queda el `Service`, que sí describe lo que la página ofrece.
- **`headline` distinto del H1** — en `ley-karin`, `ciberseguridad-chile` e `ia-cultura-organizacional` el titular del JSON-LD era otro. Ahora el H1 y la descripción se declaran una vez por página (`H1`, `DESCRIPTION`) y los usan el marcado visible, los metadatos y el dato estructurado, así que no pueden divergir.
- **`description` distinta del `<meta description>`** — corregido en los cuatro artículos donde ocurría, por el mismo mecanismo.
- **`dateModified`** — solo se emite cuando existe una revisión real en `updated` (ver `getArticleDates` en `src/lib/blog-posts.ts`). Repetir la fecha de publicación decía «nunca se ha revisado» y no aportaba nada; si no hay revisión, el campo se omite.
- **`openingHoursSpecification` sin respaldo visible** — el horario ya se publicaba en `llms.txt`, así que en lugar de borrar un dato verdadero se añadió una fila «Horario» visible en `/contacto`, junto a teléfono y correo.
- **`ItemList` de portada** — renombrado a «Perspectivas y Actualidad - BOSS Asesorías», el encabezado que el visitante ve, en vez de «Blog».

### Contenido y actualidad

- Las noticias de portada se rehicieron con cuatro piezas ALTA y disjuntas del blog, cada una con su fuente (`sourceUrl` / `sourceName`) y un enlace interno «Nosotros te ayudamos».
- Se publicaron **cuatro artículos nuevos**: `multas-registro-jornada`, `ceal-sm-suseso`, `circular-suseso-mineria` e `ia-prevencion-accidentes-laborales`, con sus cuatro imágenes propias.
- Se descartó usar ChileCompra como fuente.
- `fiscalizaciones-dt` sigue en **borrador** (`draft: true`): existe como página, pero lleva `noindex` y queda fuera del sitemap, de `/blog`, del RSS y de `llms.txt` hasta que el cliente confirme fecha e imagen.

### Consentimiento y medición

- Banner de cookies propio (`src/components/consent-banner.tsx`) con estado `pending` / `granted` / `denied`, persistido en `localStorage` y consumido por `src/lib/consent.ts`.
- Consent Mode v2: hasta que el visitante acepta no se carga la medición; al retirar el consentimiento se borran las cookies.
- Se concede solo `analytics_storage`. La publicidad no se declara porque no se usa.
- Eventos definidos en `docs/medicion_conversiones.md`: `form_submit_success`, `whatsapp_click`, `phone_click`, `email_click`.

### Desarrollo local

`next.config.ts` ganó `allowedDevOrigins: ['localhost', '127.0.0.1', '192.168.1.84']`. Sin eso, el dev server bloqueaba `/_next/webpack-hmr` cuando se abría por `127.0.0.1`, la página no hidrataba y el banner de cookies parecía roto. En producción nunca hubo fallo. Los headers de seguridad (CSP con `unsafe-eval` solo en dev, HSTS con `preload`) quedaron intactos.

## Verificación realizada

Checks del proyecto, en verde tras los cambios: `npm run lint` (0), `npm run typecheck` (0), `npm run build` (0).

Sobre el HTML compilado y luego sobre producción:

- `HowTo` = 0 en `/soluciones` y sus tres subpáginas; `Service` presente.
- En los ocho artículos publicados, `headline` idéntico al `<h1>` y `description` idéntica al `<meta name="description">`; `dateModified` omitido en todos.
- `ItemList` de portada con `name: "Perspectivas y Actualidad - BOSS Asesorías"` y cuatro `BlogPosting`.
- `/contacto` sirve «Lunes a viernes, 09:00 a 18:00 (hora de Chile)» y el JSON-LD mantiene el horario.
- Banner de cookies probado en dev: aceptar → `granted`, rechazar → `denied`, «Preferencias de cookies» reabre en `pending`.
- Fila «Horario» revisada visualmente en producción: icono y texto arrancan en la misma coordenada que Teléfono y Email (icono x=57 px, texto x=97 px, alto 52 px), con el mismo ritmo vertical.

Deploys de producción verificados con la API de Vercel, del más antiguo al más reciente. Es el registro de lo que se comprobó al cerrar cada tanda, no una lista de cuál sirve ahora: eso lo decide el último commit de `main`.

| Deploy | Commit | Estado |
|---|---|---|
| `dpl_EoMdSkYoCgJgxdAAsa1uFuoE3PAi` | `0063922` | READY / PROMOTED |
| `dpl_GSZY8H2oqMy6WncZKDUjtrJGZHNj` | `bfdfb0c` | READY / PROMOTED |
| `dpl_CqMarh61md3tZTvbrsohdm9XmCnU` | `f163988` | READY / PROMOTED |
| `dpl_FxefDz78sjjcrwNr5URRCDQh7zT2` | `9737089` | READY / PROMOTED |
| `dpl_HFmsgx11LB91Lg8YkXsqURV2AfDg` | `b130236` | READY / PROMOTED |

## Search Console: estado real

**Sitemap.** `https://www.bossasesorias.cl/sitemap.xml`, enviado el 1 jul 2026, última lectura **28 nov 2026**, estado **Correcto**, 0 errores y 0 avisos, 14 páginas descubiertas. El archivo que sirve el sitio tiene **18 URLs**: la diferencia son los cuatro artículos del 29/11, que aún no estaban en esa lectura. `robots.txt` declara el sitemap y permite explícitamente a GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot y OAI-SearchBot.

**Informe de Páginas (datos al 22/11).** 12 indexadas, 9 sin indexar con cuatro motivos: 5 con redirección, 2 con 404, 1 «descubierta: actualmente sin indexar» y 1 «rastreada: actualmente sin indexar». El informe va con retraso respecto a la realidad medida por inspección.

**Inspección URL por URL (29/11).** Indexadas 16 de las 18 del sitemap: `/`, `/blog`, `/soluciones` y sus tres subpáginas indexables, `/empresa/areas`, `/empresa/por-que-boss`, `/contacto` y los siete artículos publicados salvo el de IA.

Las tres que no están indexadas:

| URL | Estado | Motivo |
|---|---|---|
| `/blog/ia-prevencion-accidentes-laborales` | «Google no reconoce esta URL» | Publicada el 29/11; el sitemap se leyó el 28/11 y no tiene enlaces entrantes aún |
| `/soluciones/capacitaciones` | «Rastreada: actualmente sin indexar» (último rastreo 18 jun 2026) | Google la rastreó y decidió no indexarla: contenido muy solapado con las otras páginas de solución |
| `/politica-de-privacidad` | «Google no reconoce esta URL» | Esperado: sigue con `noindex` porque `POLITICA_VALIDADA` es `false` |

Los 5 redirects y 2 errores 404 del informe son URLs descubiertas por enlaces (no por el sitemap). Se comprobó que las variantes con barra final y las de `http://` o sin `www` responden 308 a la canónica (`/blog/` → `/blog`, `bossasesorias.cl` → `www.bossasesorias.cl`), que es el patrón habitual de ese cubo.

**Solicitudes de indexación.** Aceptadas el 29/11 para `/`, `/blog`, `/blog/multas-registro-jornada`, `/blog/ceal-sm-suseso` y `/blog/circular-suseso-mineria`. La de `/blog/ia-prevencion-accidentes-laborales` quedó bloqueada por cuota diaria; se reintentó y Google sigue devolviendo «Cuota superada». La cuota se reinicia a medianoche hora del Pacífico (≈05:00 en Chile), no a medianoche local.

Nota operativa: la integración de Search Console **no tiene endpoint de solicitud de indexación** (solo inspección, sitemaps y datos de rendimiento). Esa acción se hace en la interfaz web, y en el layout estrecho hay que abrir el panel a ≥1400 px para que aparezca el buscador de inspección.

## Pendientes y bloqueos

| Tema | Estado | Qué falta |
|---|---|---|
| Cuota de indexación GSC | Bloqueado | Reintentar `/blog/ia-prevencion-accidentes-laborales` pasada la renovación |
| Relectura del sitemap | Pendiente | Reenviar el sitemap en GSC (misma URL) para forzar la relectura con las 18 URLs |
| `/soluciones/capacitaciones` | Pendiente | Contenido diferenciado o enlaces internos; es un cambio de página, sin autorizar |
| Política de privacidad | Bloqueado por el cliente | Faltan razón social/RUT, delegado de datos, contratos de encargo y base de la transferencia, plazo de conservación de las consultas, plazos de respuesta, fecha de la Agencia y mención de menores. Desde `f163988` esos datos ya no se muestran en la página: se omiten del texto para no publicar nada sin confirmar. Al completarlos se escribe el dato, se pone `POLITICA_VALIDADA = true` y la página entra al sitemap |
| Eventos clave en GA4 | Bloqueado | `ACCESS_TOKEN_SCOPE_INSUFFICIENT` (403): `form_submit_success` y `whatsapp_click` hay que marcarlos a mano en la UI |
| LinkedIn `sameAs` | Sin confirmar | El perfil devuelve 999 (anti-bot), así que no se pudo verificar |
| JSON-LD de la auditoría | Hecho | `550e5cc` añadió `ContactPage` en `/contacto`, `CollectionPage` en `/soluciones` y en el índice del blog, e `image` y `contactPoint` en `Organization`. No queda ningún punto de la auditoría pendiente de autorizar |

## Cómo reproducir las comprobaciones

```bash
# checks antes de cualquier push
npm run lint && npm run typecheck && npm run build

# el sitemap y robots que sirve producción
curl -s https://www.bossasesorias.cl/sitemap.xml | grep -c '<loc>'
curl -s https://www.bossasesorias.cl/robots.txt

# bloques JSON-LD de una página (el atributo id precede a type en Next)
curl -s "https://www.bossasesorias.cl/blog/ley-40-horas?cb=$RANDOM" \
  | grep -o '<script[^>]*application/ld+json[^>]*>'
```

## Archivos clave

- `src/lib/schema.ts` — `organizationNode`, `websiteNode`, `getSiteGraph`, `absoluteUrl`, `jsonLdHtml`.
- `src/lib/blog-posts.ts` — fuente única de los artículos; `publishedPosts` alimenta sitemap, `/blog`, RSS y `llms.txt`; `getArticleDates` decide `dateModified`.
- `src/app/sitemap.ts` — `LAST_MODIFIED` se mantiene a mano para las páginas que no son artículos.
- `src/app/robots.ts` — reglas por bot y declaración del sitemap.
- `src/components/consent-banner.tsx`, `src/lib/consent.ts`, `src/components/consent-google-analytics.tsx` — consentimiento y Consent Mode v2.
- `src/lib/home-news.ts` — noticias de portada con fuente y enlace interno.
- `docs/medicion_conversiones.md` — definición de los eventos de conversión.
