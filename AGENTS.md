# BOSS Asesorías — AGENTS.md

## Project
- **Next.js 16** App Router + React 18, Spanish (`es-CL`), hosted on Vercel.
- **shadcn/ui** (Radix primitives, Lucide icons), Tailwind CSS v3, class-based dark mode.
- Fonts: Inter (`font-body`), IBM Plex Sans (`font-headline`). Loaded via `next/font/google` in `layout.tsx`.

## Dev commands (run in order before pushing)
```bash
npm run lint          # eslint . --ext .ts,.tsx --report-unused-disable-directives --max-warnings 0
npm run typecheck     # tsc --noEmit
npm run build         # next build
```
- `npm run dev` uses `--turbopack`.
- `ANALYZE=true npm run build` — bundle analyzer (requires `@next/bundle-analyzer`).
- `npm install --legacy-peer-deps` — `.npmrc` sets `legacy-peer-deps=true`.

## Env vars
| Variable | Required | Notes |
|----------|----------|-------|
| `FORMSPREE_ID` | Yes | ID de formulario de Formspree (`/f/<id>`). El endpoint legacy por email ya no se acepta: responde 400/404. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | Fallback: `56992895726` |
| `NEXT_PUBLIC_GTM_ID` | No | GTM container ID |
| `NEXT_PUBLIC_GA_ID` | No | GA4 measurement ID |
| `GOOGLE_SITE_VERIFICATION` | No | Solo el valor de `content` de la etiqueta meta de Search Console. Si falta, no se emite la etiqueta. |

All `NEXT_PUBLIC_*` remain at build time. `.env` and `.env.local` are gitignored.

## Architecture
- **App Router** — routes under `src/app/`. Entry: `layout.tsx` → `page.tsx`.
- **Server components** by default. Client components use `"use client"` (`contact-form.tsx`, `header.tsx`, `navigation.tsx`, `dynamic-whatsapp-button.tsx`, `stats-counter.tsx`, `whatsapp-button.tsx`).
- **Server actions** in `src/app/actions.ts` — `submitContactForm` (Zod validation → Formspree POST).
- **SEO**: Each page exports `metadata` (title template `%s | BOSS`). Sitemap in `src/app/sitemap.ts`, robots in `src/app/robots.ts`, feed in `src/app/rss.xml/route.ts`.
- **JSON-LD**: renderizado con una etiqueta `<script type="application/ld+json">` normal dentro de un
  **componente de servidor**, NUNCA con `<Script>` de `next/script`. Esa última forma inyecta el
  esquema en el CLIENTE: Google lo ve (ejecuta JavaScript), pero los rastreadores de IA
  (GPTBot, ClaudeBot, PerplexityBot) no ejecutan JS y encontraban 0 bloques. El único `<Script>`
  legítimo es el de GTM en `layout.tsx`, que sí es un script de terceros.
- **Artículos del blog**: la lista vive en `src/lib/blog-posts.ts` y alimenta el sitemap, el
  índice `/blog`, el RSS y `llms.txt`. Publicar un artículo = añadirlo ahí y crear su
  `src/app/blog/<slug>/page.tsx`. No dupliques la lista en `page.tsx`.
- **Borradores**: una ficha con `draft: true` existe como página pero lleva `noindex` y queda
  fuera del sitemap, de `/blog`, del RSS y de `llms.txt` (todos leen `publishedPosts`). La
  tarjeta de la portada usa `getPublishedHref()` y tampoco enlaza mientras siga en borrador.
  Además, en **producción** la URL responde **404 real**: cada página de artículo comprueba
  `process.env.VERCEL_ENV === 'production'` y, si la ficha sigue en borrador, llama a
  `notFound()`. Vercel define `VERCEL_ENV` como `production`, `preview` o `development`;
  por eso en `next dev` (sin la variable) y en las previews de Vercel el borrador sigue
  accesible con `noindex` para que el cliente lo revise, y en el dominio público no existe.
  La comprobación se hace en el build, así que el 404 aparece o desaparece con el despliegue.
  **Publicar un borrador** (hoy `fiscalizaciones-dt`):
  1. Confirmar con el cliente la fecha de publicación y ponerla en `date` y `dateLabel`
     (hoy `dateLabel` dice «Fecha por confirmar»).
  2. Crear la imagen propia del artículo —hoy reutiliza `news-1`, la de la Ley de 40 Horas—
     y actualizar `imageId`, el `og:image` y los `alt`.
  3. Quitar `draft: true` de la ficha en `src/lib/blog-posts.ts` (o ponerlo en `false`).
     No hay que tocar la página: el sitemap, `/blog`, el RSS, `llms.txt`, la tarjeta de la
     portada y el 404 se resuelven solos con `publishedPosts` y `draft`.
  4. Ejecutar `npm run lint`, `npm run typecheck` y `npm run build`, y desplegar.
  5. Comprobar en producción que la URL responde 200, que aparece en `/sitemap.xml` y que
     su JSON-LD declara `datePublished`.
- **Pestañas**: Radix `Tabs` desmonta el contenido inactivo, así que queda FUERA del HTML y ni sus
  enlaces ni su texto son rastreables. Donde el contenido importe para SEO, usar `forceMount`.
- **Google Analytics**: GA4 via `@next/third-parties/google` + gtag fallback in `src/lib/analytics.ts`. GTM also injected in `layout.tsx`. Both conditional on env vars.
- **Analytics events**: `form_submit_success`, `whatsapp_click`, `phone_click` y `email_click`,
  definidos en `docs/medicion_conversiones.md`. Sin GTM/GA no se envía nada.

## Structure
- `src/app/{soluciones,empresa,contacto}/` — route groups
- `src/components/ui/` — 36 shadcn/ui primitives. Do not edit directly; regenerate via shadcn CLI if needed.
- `src/lib/utils.ts` — `cn()` (clsx + tailwind-merge)
- `src/lib/placeholder-images.ts` — typed image metadata array referenced across pages
- `src/hooks/use-toast.ts` — toast notification hook

## Security headers (set in `next.config.ts`)
- CSP: `unsafe-eval` allowed only in dev (Turbopack HMR). Prod: no eval.
- HSTS: `max-age=63072000; includeSubDomains; preload`
- All images local (`remotePatterns: []`).

## Deploy
`git push origin main` → Vercel auto-deploy.
