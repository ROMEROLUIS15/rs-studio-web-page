# Estándar de ingeniería de RS Studio

Cada cambio debe poder revisarse por su contrato, verificarse con pruebas proporcionales y operarse sin exponer datos de clientas. Este documento define los controles requeridos y la evidencia que permite considerarlos activos.

## Antes de cerrar un cambio

1. Identifica el recorrido afectado, la fuente de los datos y los efectos externos.
2. Trabaja en la capa responsable y agrega pruebas de regresión para los cambios de comportamiento verificables.
3. Ejecuta los controles aplicables y registra el resultado observado, las limitaciones y la evidencia pendiente.

## Arquitectura y responsabilidades

Adopta la estructura objetivo de forma incremental al modificar una funcionalidad. Crea módulos cuando tengan una responsabilidad y una frontera concretas.

| Ubicación | Responsabilidad |
| --- | --- |
| `src/pages/` | Composición de rutas y pantallas. |
| `src/components/ui/` | Componentes presentacionales, accesibles y reutilizables. |
| `src/features/<feature>/` | Contenedores, controles, estado del flujo y contratos locales al separar una funcionalidad. |
| `src/data/`, `src/lib/` | Configuración pública validada y adaptadores compartidos de cliente. Conserva aquí el constructor de enlaces de WhatsApp. |
| `backend/app/api/` | HTTP, autenticación y autorización aplicables, esquemas, límites de entrada y errores. |
| `backend/app/application/`, `backend/app/domain/` | Casos de uso, puertos e invariantes. El dominio se mantiene independiente de FastAPI, persistencia y proveedores. |
| `backend/app/infrastructure/` | Adaptadores de catálogo, persistencia, proveedor visual y Cronix. |
| `evals/` | Fixtures sintéticos, lógica de evaluación y resultados sanitizados. |

- Aplica SOLID con responsabilidades pequeñas, dependencias explícitas y contratos delimitados. Usa nombres que expresen la intención y reutiliza las reglas cuando exista un dueño compartido.
- Inyecta adaptadores en la composición del backend. Mantén los detalles de proveedor, transporte y persistencia fuera de los casos de uso y agrega abstracciones cuando resuelvan una necesidad concreta.
- Usa identificadores de servicio estables. El negocio aprueba catálogo, fotos y contenido editorial. Para precio, duración y disponibilidad de una cita usa los datos aprobados y vigentes de Cronix. Una copia pública debe indicar su fuente y su vigencia. Oculta los precios y duraciones pendientes de aprobación.
- Centraliza el destino público de WhatsApp. El teléfono del estudio es un dato de contacto. El enlace de agenda que genera Cronix puede usar un número compartido. Verifica con el negocio qué canal recibe cada acción. Para el flujo Cronix, usa su enlace vigente e incluye el código del comercio y, cuando se haya elegido, el nombre del servicio en el mensaje editable.

## Tipado, contratos y renderizado

- Usa TypeScript con `strict`, `noImplicitAny` y `strictNullChecks` en las configuraciones aplicables. Prohíbe `any` explícito e implícito, conversiones que eludan tipos, supresiones nuevas y la aserción no nula `!`. Limita `unknown` a fronteras y errores externos y estrecha o valida el valor antes de consumirlo.
- Anota parámetros, retornos y estructuras de dominio en Python. Adopta un único checker en modo estricto, Ruff para lint y Pydantic para las fronteras. Transforma errores externos en resultados tipados o errores controlados.
- Deriva el contrato de cliente del OpenAPI producido por los esquemas del servidor. Usa una convención de nombres y prueba solicitudes, respuestas y errores entre frontend y backend. Valida la salida del modelo como entrada externa.
- Mantén puro el render de React. Deriva valores en render o selectores. Los handlers inician acciones del usuario y los efectos sincronizan sistemas externos y cancelan operaciones obsoletas. Evita estado duplicado, claves inestables y memoización sin evidencia.
- Cubre carga, error, vacío, baja confianza y reintento. Comprueba teclado, foco visible, contraste, etiquetas y reducción de movimiento. Dimensiona las imágenes para evitar saltos, aplaza imágenes fuera de la primera vista y mide el costo del bundle y del asesor ante cambios relevantes.

## POST idempotentes y resiliencia

Todo POST que escriba datos, inicie un efecto externo o facture inferencia exige `Idempotency-Key`. La clave tiene longitud limitada y queda acotada por comercio validado y operación. Cuando el POST actúa sobre una cuenta o datos de clientas, también queda acotada por identidad o sesión verificada. En la demostración pública, el comercio proviene de la configuración del servidor y cada intento lógico usa un UUID v4 efímero.

1. Valida y normaliza el cuerpo. Calcula una huella con los datos que cambian el resultado y reserva la ejecución de forma atómica con una restricción de unicidad que comparten todas las instancias.
2. Repetir clave y petición devuelve el mismo resultado final y código HTTP sin ejecutar de nuevo el efecto. Usar la misma clave con otro cuerpo devuelve `409`. Una operación en curso responde con un estado documentado y una espera acotada.
3. Registra el resultado mínimo necesario y define una caducidad que cubra los reintentos admitidos. Distingue un fallo previo al efecto de uno con resultado incierto y documenta la recuperación de operaciones interrumpidas.
4. Para efectos externos, usa la idempotencia del proveedor o reconcilia resultados inciertos antes del reintento. Aplica backoff, jitter y un presupuesto de reintentos. El cliente conserva la clave al reintentar la misma acción.
5. Prueba reintentos idénticos, cambios de cuerpo, concurrencia, caducidad, fallos parciales y separación entre comercios.

Las integraciones definen timeouts, límites de tráfico y presupuesto de inferencia. Registra identificadores opacos de correlación, estado, latencia y costo agregado. Define señales de degradación y una respuesta útil si el proveedor falla.

## Configuración, seguridad y privacidad

- Usa un `.env` local ignorado por Git y versiona un `.env.example` con valores ficticios cuando se incorporen variables de aplicación. Valida al iniciar cada proceso las variables que consume. Los errores mencionan el nombre y omiten el valor. En CI y producción, inyecta variables desde un gestor de secretos con permisos mínimos. Trata toda variable `VITE_*` como pública porque está disponible para el código cliente. [Variables de entorno en Vite](https://vite.dev/guide/env-and-mode)
- Separa configuración por entorno y por comercio. Deriva el ámbito de configuración confiable o credenciales verificadas en el servidor. Autoriza cada lectura y escritura, incluye el ámbito en búsquedas y claves de caché y prueba el acceso cruzado. Rechaza operaciones con un ámbito ausente o ambiguo.
- Mantén efímeras las fotos de clientas por defecto. Si se autoriza conservarlas, documenta propósito, consentimiento, acceso y caducidad. Valida tamaño, tipo real y dimensiones y elimina metadatos innecesarios. Excluye fotos privadas, datos personales, secretos y mensajes del repositorio, bundle, URLs, logs, artefactos y evals. Verifica la retención del proveedor antes de enviar fotos. El material editorial público requiere aprobación para publicación.
- Usa HTTPS y comprueba las cabeceras de la web y de la API en el despliegue real. Define CSP con orígenes y capacidades justificados, incluidos mapas y fuentes cuando estén activos. Aplica `frame-ancestors`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` y `Permissions-Policy` con permisos mínimos. Activa HSTS cuando el dominio esté listo para HTTPS. Usa `Cache-Control: no-store` en respuestas privadas y CORS con orígenes, métodos y cabeceras explícitos. [OWASP Secure Headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)
- Valida autorización, método, tipo y tamaño del cuerpo. Acota tráfico, concurrencia y costos de inferencia. Usa consultas parametrizadas y errores sin trazas internas. Para sesiones con cookies, aplica atributos seguros y protección CSRF donde corresponda. Selecciona controles según los riesgos de la superficie. [OWASP ASVS](https://asvs.owasp.org/) · [OWASP API Security](https://api-security.owasp.org/)
- Ante exposición de una credencial, revócala y rótala. Revisa el alcance de la exposición y sanea logs o artefactos afectados. La limpieza del repositorio es una medida posterior a la rotación.

## Calidad del asesor visual

El [estándar de AI Engineering](ai-engineering.md) define cómo versionar, evaluar y promover cambios del asesor visual.

- Identifica explícitamente el modo demostración y la inferencia activa. Valida la imagen y limita su costo. El modelo propone atributos o servicios del catálogo y se abstiene si la evidencia es insuficiente. El servidor valida las sugerencias y resuelve los datos comerciales de forma determinista.
- Usa fotos aprobadas fuera de Git para medir inferencia real. Mantén fixtures sintéticos versionados para CI. Separa entrenamiento y evaluación por sesión, etiqueta aciertos y errores con el estudio y registra versión del modelo y del catálogo. Reporta precisión, relevancia de las primeras opciones, abstención, latencia y costo.
- Presenta por separado la prueba simulada, la evaluación real del modelo y la verificación del recorrido completo. Mide visitas, selección de estilo, clics y citas confirmadas como eventos distintos. Atribuye citas a la web únicamente si existe una correlación con referencias opacas y sin datos personales.

## Controles de entrega

Versiona los comandos de verificación y reutilízalos en local y CI. Los hooks dan retroalimentación temprana. Los checks requeridos de CI se ejecutan de forma independiente. [Git hooks](https://git-scm.com/docs/githooks)

| Momento | Control requerido |
| --- | --- |
| `pre-commit` | Detecta secretos con Gitleaks en el contenido preparado y verifica formato y lint rápidos de los archivos afectados. Redacta los hallazgos. |
| `pre-push` | Ejecuta tipado estricto, lint, pruebas y build para cada commit de punta distinto en una copia aislada. Instala las dependencias desde los lockfiles del commit y bloquea el push ante cualquier fallo. |
| Pull request | Repite los controles con instalación desde lockfiles. Distingue SAST, auditoría de dependencias (SCA) y detección de secretos. `RS Studio Quality Gate` requiere el éxito de todos los controles. |
| Staging autorizado | Usa datos sintéticos y prueba web, API, contrato, headers y comportamiento degradado. Ejecuta DAST pasivo solo contra staging autorizado. |
| Promoción y producción | Promueve el artefacto verificado por hash, con configuración y permisos por entorno. Registra versión, evidencia y prueba de humo. Ante una regresión, revierte a un artefacto conocido y valida la compatibilidad de datos. |

- GitHub Actions usa un token de lectura por defecto, permisos explícitos por job, acciones fijadas a SHA completo y credenciales efímeras donde se admita OIDC. Ejecuta el código de PR sin secretos de despliegue. Limita el trabajo de despliegue a referencias y entornos protegidos. [GitHub Actions seguro](https://docs.github.com/en/actions/reference/security/secure-use)
- Resuelve las fallas de controles aplicables antes de promover. Las excepciones tienen alcance, justificación, revisión y fecha de caducidad. Conserva la evidencia redactada sin incorporar datos de clientas.

### Estado de adopción

`npm run verify` ejecuta lint, tipado, pruebas, regresiones sintéticas y build. El POST del asesor exige una clave de idempotencia. FastAPI y Vercel tienen cabeceras versionadas. Los hooks, las auditorías y la preparación de artefactos están documentados en la guía de entrega. La activación de checks obligatorios, pruebas sobre un despliegue y promoción requieren verificar sus entornos respectivos. [Verificación y entrega](../scripts/README.md) · [Workflow](../.github/workflows/ci.yml)
