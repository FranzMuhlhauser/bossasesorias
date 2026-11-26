# Medición: Search Console y Google Analytics

Esta guía explica, sin conocimientos técnicos, cómo comprobar que Google ve el
sitio y cómo empezar a medir las consultas que llegan. Está pensada para
alguien que administra el sitio desde Vercel y las herramientas de Google, no
para programadores.

No hay que tocar el DNS ni pedir acceso al dominio: la verificación se hace
con una etiqueta que el sitio ya sabe publicar, y Analytics con un identificador
que se configura en Vercel.

> **Importante:** nunca guardes contraseñas, códigos de recuperación ni tokens
> en el repositorio, en documentos compartidos abiertos ni en el chat. Esta guía
> solo usa valores públicos (el identificador del sitio y el de la propiedad de
> Analytics), que no permiten entrar a ninguna cuenta.

---

## Estado actual (26 de noviembre de 2026)

Revisión hecha con las capturas de Search Console, la cuenta de Formspree y el
sitio en producción.

| Punto | Estado | Qué falta |
|-------|--------|-----------|
| Search Console | **Verificado** como propiedad de **Dominio** (`sc-domain:bossasesorias.cl`). Esa verificación se hizo por DNS y cubre `www`, sin `www`, `http` y `https`. | Nada. El paso 1 de esta guía **no hace falta**: la etiqueta meta solo se usa en propiedades de tipo «Prefijo de URL». |
| Sitemap | Ya enviado: `https://www.bossasesorias.cl/sitemap.xml`. | Revisar que siga en estado **Correcto** (paso 4). |
| Indexación | 12 páginas indexadas y 9 sin indexar, por 4 motivos. | Abrir el detalle de esos 4 motivos (paso 4). |
| Rendimiento (3 meses) | 14 clics, 956 impresiones, CTR 1,5 %, posición media 20,3. | Registrar esta cifra como línea base del punto de partida (paso 5). |
| GA4 / GTM | **No configurados.** El HTML de producción no carga ningún script de `googletagmanager.com` ni contiene un ID `G-`/`GTM-`. | Crear la propiedad de GA4 y poner `NEXT_PUBLIC_GA_ID` en Vercel (paso 2). Sin esto no se mide ninguna visita ni conversión. |
| Formspree | Las dos direcciones están verificadas (`fmuhlhauser.programador@gmail.com` y `contacto@bossasesorias.cl`), pero **no hay ningún formulario creado**. | Crear el formulario en Formspree y usar su identificador `/f/<id>` en `FORMSPREE_ID` (ver `docs/medicion_conversiones.md`). Un correo verificado no basta: el endpoint antiguo por correo fue retirado. |

### Sobre las 9 páginas sin indexar

Cuatro motivos distintos suelen corresponder a la misma causa: direcciones que
llegan al sitio por el camino largo y acaban redirigidas.

- Comprobado el 26-11-2026: `https://bossasesorias.cl/` responde con una
  redirección **temporal (307)** hacia `https://www.bossasesorias.cl/`. Lo
  correcto para SEO es una redirección **permanente (308 o 301)**: con una
  temporal Google mantiene la dirección antigua como si pudiera volver a ser la
  buena. Esto se corrige en el panel del dominio (Vercel), no en el código del
  sitio.
- Las variantes `http://` y sin `www` explican varios de esos motivos; no son
  páginas rotas, solo duplicados que Google descarta. Se revisan en
  **Indexación → Páginas**, abriendo cada motivo, y no requieren cambios en el
  código mientras el sitemap siga listando únicamente `https://www.`.
- El sitemap declara 14 direcciones y Search Console conoce 12 indexadas. Si
  alguna de las que faltan es una página real de contenido (no una variante),
  conviene usar **Inspección de URLs** sobre ella para ver qué dice Google.

---

## 0. Qué se configura y dónde

| Dato | Variable en Vercel | Dónde se obtiene |
|------|--------------------|------------------|
| Código de verificación de Search Console | `GOOGLE_SITE_VERIFICATION` | Search Console, al añadir la propiedad (paso 1) |
| Identificador de GA4 | `NEXT_PUBLIC_GA_ID` | Google Analytics, al crear el flujo web (paso 2) |
| Identificador de contenedor de GTM (opcional) | `NEXT_PUBLIC_GTM_ID` | Google Tag Manager, si se usa |

El sitio ya está preparado: si una de estas variables no existe, no se publica
nada relacionado con ella. **Cada vez que se cambie una de estas variables hay
que volver a desplegar** (Vercel → Deployments → Redeploy), porque el valor se
incluye en el momento de construir el sitio.

---

## 1. Verificar la propiedad en Search Console (prefijo de URL + etiqueta meta)

> **Este paso ya está resuelto.** La propiedad actual es de tipo **Dominio**
> (`sc-domain:bossasesorias.cl`), verificada por DNS. La etiqueta meta solo sirve
> para una propiedad de **prefijo de URL**, así que hoy no se publica ninguna y
> no hay que configurar `GOOGLE_SITE_VERIFICATION`. Lo que sigue queda como
> procedimiento de respaldo, por si algún día se crea una propiedad de prefijo
> en lugar de la de dominio.

Se usa el método de **prefijo de URL** cuando no se quiere (o no se puede)
modificar el DNS.

1. Entra a <https://search.google.com/search-console> con la cuenta de Google
   que deba ser propietaria (idealmente una cuenta de la empresa, no personal).
2. Arriba a la izquierda, en el selector de propiedades, elige **Añadir
   propiedad** → **Prefijo de URL**.
3. Escribe la dirección exacta del sitio, con `https://` y con `www`:
   `https://www.bossasesorias.cl/` → **Continuar**.
4. En la lista de métodos de verificación, abre **Etiqueta HTML**. Google muestra
   algo así:

   ```html
   <meta name="google-site-verification" content="AbCdEf123...xyz" />
   ```

   Copia **solo el valor de `content`** (lo que está entre las comillas), no la
   etiqueta completa y sin las comillas.
5. En Vercel: **Project → Settings → Environment Variables** → añade
   `GOOGLE_SITE_VERIFICATION` con ese valor, marcada para **Production** (y
   Preview si se quiere probar antes). Guarda.
6. Vuelve a desplegar: **Deployments → ··· del último → Redeploy**.
7. Comprueba el resultado abriendo <https://www.bossasesorias.cl/> y usando
   «Ver código fuente». Debe aparecer **una sola vez**:

   ```html
   <meta name="google-site-verification" content="AbCdEf123...xyz"/>
   ```

   Si no aparece, revisa que la variable esté en Production y que el despliegue
   sea posterior al cambio.
8. Vuelve a Search Console y pulsa **Verificar**. Si falla, espera unos minutos
   y repite: Google a veces tarda en leer la página recién desplegada.

La etiqueta se queda en el sitio de forma permanente (es lo que mantiene la
propiedad verificada). No la borres después.

### Si se prefiere Google Tag Manager

También se puede verificar con GTM (etiqueta «HTML personalizado» con la meta de
Google). No es necesario si ya se hizo el paso 1, y hacerlo por los dos caminos
no aporta nada. El sitio ya admite GTM si se configura `NEXT_PUBLIC_GTM_ID`.

---

## 2. Crear la propiedad GA4 y su flujo web

> **Pendiente a la fecha de este documento.** Producción no carga ningún script
> de medición: los pasos de abajo son los que faltan para empezar a tener datos
> de navegación (no de búsqueda, que ya vienen de Search Console).

1. Entra a <https://analytics.google.com> con la misma cuenta.
2. **Administrar** (engranaje, abajo a la izquierda) → **Crear** → **Propiedad**.
   - Nombre: `BOSS Asesorías — sitio web`.
   - Zona horaria: `Chile` y moneda `Peso chileno (CLP)`.
3. Al continuar, elige el sector y el tamaño de la empresa; son datos
   descriptivos y no afectan a la medición.
4. En **Plataforma web**, crea un **flujo de datos web**:
   - URL del sitio: `https://www.bossasesorias.cl`
   - Nombre del flujo: `Sitio web`
5. Copia el **ID de medición**, que empieza por `G-` (por ejemplo
   `G-XXXXXXXXXX`).
6. En Vercel añade `NEXT_PUBLIC_GA_ID` con ese valor y vuelve a desplegar.
7. Comprobación: abre el sitio, entra a GA4 → **Informes → Tiempo real** y
   navega por dos o tres páginas. Deberías verte a ti mismo como usuario activo
   en unos segundos.
8. En **Administrar → Flujos de datos → tu flujo → Configuración de etiquetas**
   puedes activar la «medición mejorada» (desplazamiento, clics salientes,
   búsqueda interna). Es opcional y no cambia el código del sitio.

Si además se usa GTM (`NEXT_PUBLIC_GTM_ID`), no hace falta configurar GA4 dos
veces: el contenedor puede cargar la etiqueta de GA4 y el sitio seguirá
enviando los mismos eventos.

---

## 3. Marcar como conversiones los eventos del formulario y del contacto

Los eventos ya están programados en el sitio y solo se envían cuando existe
GA4 o GTM (ver `docs/medicion_conversiones.md` para el detalle técnico). Son
cuatro:

| Evento | Qué significa |
|--------|---------------|
| `form_submit_success` | La persona envió el formulario de contacto y el servidor lo aceptó. **Es la conversión principal.** |
| `whatsapp_click` | Clic en un enlace de WhatsApp. |
| `phone_click` | Clic en el teléfono. |
| `email_click` | Clic en el correo. |

### Con GA4 conectado directamente (`NEXT_PUBLIC_GA_ID`)

1. Abre el sitio y realiza tú mismo una consulta de prueba para que GA4 reciba
   los eventos (o espera a que llegue tráfico real). Los eventos personalizados
   tardan hasta 24 horas en aparecer.
2. En GA4: **Administrar → Visualización de datos → Eventos**. Busca
   `form_submit_success` en la lista.
3. Activa el interruptor **«Marcar como conversión»** de ese evento. Repite con
   `whatsapp_click`, `phone_click` y `email_click` si se quieren contar como
   conversiones secundarias.
4. Alternativa más ordenada: **Administrar → Eventos → Crear evento**, crear un
   evento nuevo (por ejemplo `consulta_web`) a partir de
   `form_submit_success`, y marcar ese como conversión. Así el nombre de la
   conversión no depende del nombre técnico.
5. Las conversiones se ven en **Informes → Interacción → Conversiones** (puede
   tardar un día en mostrarse).

### Con GTM (`NEXT_PUBLIC_GTM_ID`)

1. En GTM crea un **activador** «Evento personalizado» por cada nombre de la
   tabla.
2. Crea una **etiqueta** GA4 de tipo «Evento» por cada uno, usando el mismo
   nombre y enviando `form` o `location` como parámetros si se quieren
   desglosar.
3. Publica el contenedor y marca las conversiones en GA4 como en el apartado
   anterior.

No midas como conversión el clic en «Enviar»: eso solo indica intención. El
sitio ya distingue el envío aceptado del rechazado.

---

## 4. Enviar el sitemap a Search Console

El sitio publica su propio sitemap en `https://www.bossasesorias.cl/sitemap.xml`
y `robots.txt` ya lo anuncia. **Ya está enviado**, así que este apartado sirve
para comprobar su estado y para el día en que haya que reenviarlo (por ejemplo,
tras añadir páginas nuevas).

1. En Search Console, con la propiedad **bossasesorias.cl** (tipo Dominio)
   seleccionada, abre **Indexación → Sitemaps**.
2. Si `sitemap.xml` ya aparece en la lista, no lo agregues otra vez: mira la
   columna **Estado**. Solo si no está, escribe `sitemap.xml` (sin dominio ni
   barra inicial) en «Añadir un sitemap nuevo» y pulsa **Enviar**.
3. Debe quedar en estado **Correcto**. Si dice «No se ha podido leer», abre
   <https://www.bossasesorias.cl/sitemap.xml> en el navegador: debe mostrar una
   lista de direcciones, no un error.
4. Revisa también **Índices → Páginas** durante las primeras semanas: ahí se ve
   qué páginas Google ha indexado y cuáles excluye.

No hace falta crear otro sitemap ni cambiar el DNS.

---

## 5. Registrar la línea base de los primeros 30 días

El objetivo de este mes no es mejorar nada, sino **tener una foto del punto de
partida** para poder comparar después. Anota los datos una vez por semana, en
una hoja de cálculo de la empresa (no en el repositorio).

### Punto de partida ya conocido (26 de noviembre de 2026)

Estas cifras salen de la pestaña **Rendimiento** con el filtro «3 meses» y son
la primera fila de la línea base:

| Indicador | Valor al 26-11-2026 |
|-----------|---------------------|
| Clics totales | 14 |
| Impresiones totales | 956 |
| CTR medio | 1,5 % |
| Posición media | 20,3 |
| Páginas indexadas | 12 |
| Páginas sin indexar | 9 (4 motivos) |

Que la posición media ronde el puesto 20 significa que el sitio ya aparece en
las páginas 2 y 3 de Google: hay visibilidad, pero casi nadie llega a hacer
clic. Ese es el margen de mejora más grande a corto plazo.

### En Search Console (pestaña **Rendimiento**)

- Fechas: últimos 28 días, y también «3 meses» para ver si ya había historial.
- Anota cuatro cifras: **Clics totales**, **Impresiones totales**, **CTR
  medio** y **Posición media**.
- Abre la pestaña **Consultas** y guarda las 20 búsquedas que más impresiones
  reciben (aunque tengan 0 clics: son las oportunidades).
- Abre la pestaña **Páginas** y anota las 10 direcciones con más clics.
- Abre **Índices → Páginas** y anota cuántas páginas están «Indexada» y cuáles
  figuran como «Excluida» con su motivo.

### En GA4

- **Informes → Adquisición → Adquisición de tráfico**: usuarios, sesiones y
  conversiones por canal (Orgánico, Directo, Referencia, Social).
- **Informes → Interacción → Eventos**: cuántas veces se disparó cada evento de
  la tabla del apartado 3.
- Si hay campañas de pago o redes sociales, anota también su gasto del mes para
  poder calcular el coste por consulta más adelante.

### Cómo leerlo

- Las primeras 2–4 semanas suelen tener muy pocos datos: es normal. No cambies
  el sitio por lo que veas en los primeros días.
- Compara siempre periodos del mismo largo (28 días con 28 días).
- Si `form_submit_success` es 0 pero hay sesiones, el problema está en el
  formulario o en la oferta, no en el tráfico. Si hay consultas pero pocas
  sesiones, el problema está en la visibilidad (Search Console).
- Guarda cada corte con su fecha. El valor de la línea base está en la
  comparación, no en el número aislado.

---

## 6. Pendientes que dependen del cliente

- Decidir qué cuenta de Google será la propietaria de GA4 (Search Console ya
  está verificada con una propiedad de dominio; conviene que la cuenta sea de la
  empresa y tenga al menos dos personas con acceso).
- Pedir a Webnetico que la redirección de `bossasesorias.cl` (sin `www`) hacia
  `https://www.bossasesorias.cl/` sea **permanente (308 o 301)** y no temporal:
  hoy responde 307.
- Avisar a Webnetico de que **no hace falta ningún cambio de DNS** para la
  medición: la verificación ya está hecha y el resto se configura en Vercel.

Ninguno de estos pasos requiere contraseñas ni tokens dentro del proyecto.
