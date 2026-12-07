# Verificación y entrega

Instala las dependencias declaradas antes de ejecutar la verificación. El entorno de CI usa Node 24.22.2 y Gitleaks 8.30.1. La copia local del escáner se resuelve primero desde `git rev-parse --git-path rs-studio-tools/gitleaks` y después desde `PATH`.

```sh
npm ci
npm exec -- playwright install --only-shell chromium
npm run hooks:install
npm run verify
```

El instalador conserva un `core.hooksPath` o hook preexistente. El hook de commit valida los documentos de contexto y los archivos de entorno en el índice y analiza secretos. El hook de push escanea el historial alcanzable e instala las dependencias de cada commit de punta distinto desde `package-lock.json` antes de ejecutar `npm run verify`.

GitHub ejecuta escaneo de secretos (`Gitleaks`), auditoría de dependencias (`npm audit`) y `npm run verify -- --ci-dist`. Un push a `main` empaqueta `dist/` y `vercel.json` con su SHA de Git y sumas SHA-256.

Las cabeceras del sitio están definidas en [vercel.json](../vercel.json).
