# RS Studio

Sitio de RS Studio en Mérida, Venezuela. Presenta microblading, pestañas y cejas, con uñas como servicio adicional. La clienta puede explorar la galería y reservar por WhatsApp. El asesor visual tiene un modo de demostración identificado y una ruta directa de contacto cuando el análisis no está disponible.

## Ejecutá el proyecto

Usá Node.js 24, npm, Python 3.12 y `uv`. Instalá desde los lockfiles.

```bash
npm ci
uv sync --project backend --locked --python 3.12
cp .env.example .env
```

Iniciá la API y Vite en terminales separadas, desde la raíz.

```bash
uv run --project backend --locked uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --no-access-log
npm run dev
```

El proxy de Vite conecta `/api` con la API local. El sitio usa rutas del mismo origen. El entorno de despliegue debe servir `/api` en el origen del frontend y configurar un volumen persistente para la base de idempotencia de la API cuando se utilice SQLite.

FastAPI lee `.env` desde la raíz y da prioridad a las variables del proceso. Con `RS_STUDIO_ENVIRONMENT=production`, exige un identificador de instalación válido y una ruta absoluta para SQLite. El arranque se interrumpe ante errores de configuración o de inicialización del archivo de base de datos.

## Verificación

```bash
npm exec -- playwright install --only-shell chromium
npm run verify
```

La [guía de entrega](scripts/README.md) documenta la instalación de Gitleaks y los hooks, los controles de GitHub y el artefacto verificable.

Las pruebas HTTP usan imágenes sintéticas y cubren el contrato de datos, la validación y la idempotencia. El [benchmark de demostración](evals/benchmark_results.md) verifica fixtures deterministas. Consultá las [reglas de AI Engineering](docs/ai-engineering.md) para evaluar un modelo real antes de activarlo.

El E2E móvil usa Chromium, Vite y FastAPI. Verifica la estabilidad visual del resultado y el enlace de reserva. La [evaluación de visión](evals/README.md) se ejecuta por separado con imágenes autorizadas.

## Responsabilidades

| Capa | Trabajo |
| --- | --- |
| Vite y React | Páginas, catálogo público, galería y recorrido de la clienta. |
| FastAPI | Valida las entradas, aplica límites y conserva el resultado mínimo para reintentos idempotentes. |
| Cronix | Gestiona servicios vigentes, disponibilidad y citas a través del canal de WhatsApp configurado por el negocio. |

Leé [AGENTS.md](AGENTS.md) antes de cambiar el proyecto. El [estándar de ingeniería](docs/engineering-standards.md) reúne las reglas de arquitectura, seguridad y entrega.

## Estudio

- Mérida, Venezuela. C.C. Galerías de Antaño, Local 19.
- [RS Studio en Instagram](https://www.instagram.com/rsstudio.ve/)
