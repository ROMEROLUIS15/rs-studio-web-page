# Instrucciones para trabajar en RS Studio

Aplica el [estándar de ingeniería](docs/engineering-standards.md) a cada cambio y usa la [guía de validación](docs/validation-harness.md) para localizar los invariantes y las pruebas requeridas.

## Contexto del producto

- La web prioriza microblading, pestañas y cejas, con uñas como servicio adicional.
- Mantiene dos recorridos: agenda/consulta directa por WhatsApp o selección de acabado en la guía «Encontrá tu estilo».
- Cronix administra disponibilidad y citas mediante el formato `#rsstudio` generado en `src/lib/whatsapp.ts`. Comprueba destino y enrutamiento antes de publicar cambios de catálogo.
- Conserva la dirección visual editorial, los tokens de `src/index.css` y la composición accesible con `src/components/ui/`.

## Reglas operativas

1. Inspecciona la rama, el índice y los cambios locales antes de editar.
2. Respeta las fronteras entre UI, catálogo (`src/data/catalog.ts`), guía de estilo (`src/lib/style-selector.ts`) y constructor de enlaces (`src/lib/whatsapp.ts`).
3. Exige tipado estricto en TypeScript y evita `any` o aserciones no nulas.
4. Verifica los recorridos modificados con `npm run verify` antes de cerrar el cambio.
