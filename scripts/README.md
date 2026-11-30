# Verificación y entrega

Instala las dependencias declaradas antes de ejecutar la verificación. El entorno de CI usa Node 24.22.2, Python 3.12, uv 0.13.7 y Gitleaks 8.30.1. La copia local del escáner se resuelve primero desde `git rev-parse --git-path rs-studio-tools/gitleaks` y después desde `PATH`. Comprueba la huella del archivo oficial antes de instalarlo.

```sh
npm ci
uv sync --project backend --locked --python 3.12
npm exec -- playwright install --only-shell chromium
npm run hooks:install
npm run verify
```

El instalador conserva un `core.hooksPath` o hook preexistente. El hook de commit valida las rutas de contexto y los archivos de entorno contra el índice y analiza secretos. Solo el `.env.example` de la raíz se versiona como plantilla. El hook de push escanea el historial alcanzable e instala las dependencias de cada commit de punta distinto desde sus lockfiles. Luego ejecuta `npm run verify` en una copia temporal con `HEAD` separado. Una falla impide el push. [Git hooks](https://git-scm.com/docs/githooks)

GitHub separa el escaneo de secretos de las auditorías de dependencias. El control compartido ejecuta las reglas estáticas de seguridad, tipado, formato, pruebas de contrato y evaluación simulada. Los reportes de secretos se redactan. El resultado `RS Studio Quality Gate` requiere que todos los trabajos previos terminen con éxito. [Mapa de validaciones](../docs/validation-harness.md)

Instala Chromium otra vez si cambia la versión de Playwright en el lockfile. El comando de verificación requiere que el binario ya esté disponible. En Linux, si faltan dependencias de sistema, usa `npm exec -- playwright install --with-deps --only-shell chromium`.

Un push a `main` con los controles aprobados prepara un artefacto de frontend y API con su SHA de Git y sus sumas SHA-256. Comprueba `sha256sum -c SHA256SUMS` antes de promover ese artefacto. El workflow termina con el artefacto listo para entregar.

Las cabeceras del frontend están en [vercel.json](../vercel.json). La política permite estilos inline para los componentes que los generan, junto con los orígenes de fuentes y mapas usados en la página. Conserva la cámara en el mismo origen para cargar una referencia y comprueba estas interacciones en el entorno desplegado.

La API requiere una ruta del mismo origen. La configuración del alojamiento decide a qué instancia autorizada se envía `/api`. La comprobación de cabeceras, la prueba de humo y la promoción a producción se ejecutan cuando el destino esté definido.

## Sincronización

Actualiza las referencias remotas y comprueba la rama con `git status --short --branch` y `git rev-list --left-right --count HEAD...@{upstream}`. Dos ceros indican que la rama local y su seguimiento coinciden. Revisa por separado el estado del índice, los cambios locales y el resultado de GitHub para esa revisión.

- [Git hooks](https://git-scm.com/docs/githooks)
- [Gitleaks](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1)
- [Uso seguro de GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use)
- [Cabeceras de Vercel](https://vercel.com/docs/project-configuration/vercel-json#headers)
