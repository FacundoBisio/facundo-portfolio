<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# facundo-portfolio

Portfolio personal de Facundo Bisio. Producto y audiencia: `PRODUCT.md`. Diseño: `DESIGN.md`. Inglés en `/`, español en `/es`.

## Verificación

Antes de dar un cambio por terminado: `npm run lint && npm run typecheck && npm run build`. No hay tests.

## Reglas

- Los valores vigentes de color y tipografía son los tokens de `src/app/globals.css`: `DESIGN.md` todavía describe la paleta anterior (lima, serif, solo oscuro). `opengraph-image.tsx` y `apple-icon.tsx` repiten esos colores a mano porque Satori no lee variables CSS.
- Todo texto visible va en los dos idiomas: copy en `src/i18n/messages/{en,es}.ts`, proyectos en `src/content/projects.ts`.
- No inventar métricas, clientes ni testimonios. Si falta un dato, se deja el hueco (ver `PRODUCT.md`).
- Las animaciones usan solo `transform` y `opacity`, y respetan `prefers-reduced-motion`.
- Una ruta de metadata nueva sin extensión hay que excluirla del `matcher` de `src/proxy.ts`.
- No commitear ni pushear sin que se pida. Sin atribuciones de asistentes en commits.
