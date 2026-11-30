# Validación de cambios

La entrega se decide con controles ejecutables. Cada control conserva el resultado y se puede repetir sobre la misma revisión. Un fallo, una omisión o una cancelación de un control requerido impide aprobar la entrega.

## Contexto de trabajo

| Si el cambio toca | Contexto e invariantes |
| --- | --- |
| Navegación, catálogo o asesor | [Producto y responsabilidades](../AGENTS.md). La consulta directa y el asesor son recorridos independientes. El cliente valida los datos recibidos antes de mostrarlos. |
| API, catálogo operativo o datos | [Estándar de ingeniería](engineering-standards.md). El servidor valida entradas, mantiene el aislamiento por negocio y resuelve un reintento con la misma clave sin duplicar la operación. |
| Fotos, modelo o sugerencias | [Reglas de AI Engineering](ai-engineering.md). La demo y la inferencia real tienen evidencia propia. El modelo sugiere dentro de límites y los datos comerciales provienen del catálogo aprobado. |
| Instalación, seguridad o entrega | [Controles y comandos](../scripts/README.md). Usar los lockfiles, proteger los secretos y registrar el Git SHA del resultado probado. |

Antes de editar, identifica el punto de entrada, el cambio observable y la prueba que lo demostraría. Para cambios de comportamiento, reproduce el fallo con entradas sintéticas y conserva una regresión en el límite correspondiente. Registra el comando, el resultado y el control que bloquea la entrega si vuelve el fallo.

## Controles ejecutables

| Momento | Evidencia requerida |
| --- | --- |
| Desarrollo | `npm run verify` reúne lint, tipado, pruebas web y API, regresiones de fixtures y build. `npm run test:contract` verifica el contrato HTTP y `npm run test:e2e` cubre el recorrido móvil en Chromium. |
| Commit | `pre-commit` comprueba secretos, formato de diff y lint aplicable sobre los bytes preparados. |
| Push | `pre-push` escanea el historial alcanzable y verifica cada commit de punta distinto enviado por Git en una copia limpia. Instala las dependencias de sus lockfiles y ejecuta el mismo comando de verificación. Los cambios pendientes en el directorio de trabajo quedan fuera de la prueba. |
| GitHub | `RS Studio Quality Gate` exige éxito de secretos, auditorías y verificación. Para aplicarlo a `main`, configúralo como check obligatorio de GitHub Actions y exige que la rama esté al día antes de fusionar. [Protección de ramas](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) |

La comprobación del push puede reinstalar dependencias por cada commit distinto. GitHub ejecuta su propia verificación sobre la revisión que corresponde al evento. La configuración remota del check obligatorio se confirma en GitHub después de la primera ejecución.

## Diagnóstico de solicitudes

Consulta los eventos JSON `http.request` de FastAPI y busca el valor de la cabecera `X-Request-ID`. El evento contiene `latency_ms`, `status_code`, `outcome`, `tokens_consumed` y una huella de la clave de idempotencia cuando la solicitud contiene un UUID válido. El consumo es cero en la demo y al recuperar un resultado guardado. Mantén deshabilitado el log de acceso sin sanitizar de Uvicorn mediante `--no-access-log`.
