# RS Studio

Sitio web de R.S Studio en Mérida, Venezuela. Presenta microblading, pestañas, cejas y uñas, junto con una guía rápida de acabados («Encontrá tu estilo») y enlace directo de reserva o consulta por WhatsApp hacia Cronix (`#rsstudio`).

## Ejecutá el proyecto

Usá Node.js 24 y `npm`.

```bash
npm ci
npm run dev
```

## Verificación

```bash
npm exec -- playwright install --only-shell chromium
npm run verify
```

`npm run verify` ejecuta validación de contexto, ESLint, comprobación de tipos, pruebas unitarias (`node --test`), pruebas E2E móviles en Chromium (`tests/e2e/style-advisor.spec.ts`) y build de producción.

La [guía de entrega](scripts/README.md) documenta Gitleaks, los hooks locales y el workflow de GitHub Actions.

## Estudio

- Mérida, Venezuela. C.C. Galerías de Antaño, Local 19.
- [RS Studio en Instagram](https://www.instagram.com/rsstudio.ve/)
