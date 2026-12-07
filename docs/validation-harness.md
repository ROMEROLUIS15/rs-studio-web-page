# Validación de cambios

La entrega se decide con controles ejecutables sobre el repositorio.

## Evidencia por superficie

| Cambio | Prueba | Aceptación |
| --- | --- | --- |
| Catálogo, guía de estilo o UI | `npm test` y `npm run test:e2e` | Los acabados resuelven servicios válidos, se distinguen servicios agendables vs. de consulta, el diálogo móvil es estable y el enlace WhatsApp incluye `#rsstudio`. |
| Contexto, secretos o hooks | `node --test tests/harness/*.test.mjs` | El índice enlaza los documentos requeridos, rechaza archivos `.env*` privados y el hook `pre-push` valida commits aislados. |
| Verificación integral | `npm run verify` | Pasan contexto, ESLint, `tsc`, pruebas unitarias, E2E en Chromium y `vite build`. |
