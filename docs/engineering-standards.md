# Estándar de ingeniería de RS Studio

Cada cambio debe poder revisarse por su contrato y verificarse con pruebas proporcionales.

## Responsabilidades

| Ubicación | Responsabilidad |
| --- | --- |
| `src/pages/`, `src/components/` | Páginas, secciones editoriales y guía interactiva de estilo. |
| `src/components/ui/` | Componentes presentacionales accesibles. |
| `src/data/`, `src/lib/` | Catálogo aprobado (`catalog.ts`), selector de acabados (`style-selector.ts`) y enlaces WhatsApp (`whatsapp.ts`). |

- El negocio aprueba catálogo, fotos, precios y duraciones. Oculta precios o duraciones en servicios marcados solo para consulta (`cronixName` ausente).
- Centraliza el destino público de WhatsApp en `src/lib/whatsapp.ts` e incluye `#rsstudio` en el mensaje editable.

## Tipado, renderizado y seguridad

- Usa TypeScript estricto sin `any` ni aserciones no nulas `!`.
- Mantén puro el render de React, cuida foco, contraste, etiquetas accesibles y estabilidad visual.
- Excluye secretos y archivos `.env*` privados del repositorio.
- Configura cabeceras de seguridad en [vercel.json](../vercel.json) (CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS).

## Controles de entrega

- `pre-commit`: Gitleaks en staged, formato de diff, verificación de contexto y ESLint sobre archivos `.ts`/`.tsx`.
- `pre-push`: Gitleaks sobre historial y `npm run verify` en copia limpia del commit.
- Pull request / `main`: `RS Studio Quality Gate` en [ci.yml](../.github/workflows/ci.yml).
