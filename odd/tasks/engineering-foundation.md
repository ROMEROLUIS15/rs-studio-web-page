# Controles de ingeniería de RS Studio

Rama `fix/dependabot-alerts`, base `2afa011`. Entrega local en unidades revisables con una sola línea de trabajo. La estimación inicial superaba 400 líneas de autoría.
Verificación prevista con `npm`, `uv`, pruebas HTTP de FastAPI y comprobaciones de GitHub Actions y hooks.

## Specs

1. **S1** Configurar hooks versionados, verificaciones de integración continua, escaneo de secretos y preparación de artefactos reproducibles para entrega.
2. **S2** Aplicar tipado estricto de Python, proteger las cabeceras de sitio y API y hacer idempotente el POST de análisis sin duplicar efectos.
3. **S3** Definir reglas de evaluación, seguridad y operación del asesor visual en la gobernanza del proyecto.
4. **S4** Mantener los recorridos de RS Studio y el contrato con Cronix de los cambios previos, preservando los archivos ajenos. Verificar el punto de entrada del asesor con las nuevas reglas de la API.
5. **S5** Validar el commit de punta de cada referencia a publicar sobre una copia aislada. Una falla de instalación, escaneo o verificación debe impedir el push.
6. **S6** Consolidar en CI un resultado estricto y documentar el contexto necesario para mantener y reproducir las validaciones.
7. **S7** Ejecutar una evaluación optativa de visión en un conjunto etiquetado fuera de Git. Medir calibración, precisión con confianza ≥0,85, matriz de confusión, latencia p50/p95 y costo por inferencia con el consumo reportado.
8. **S8** Verificar el recorrido móvil con Playwright, una imagen sintética, la estabilidad visual de la recomendación y el enlace de reserva con `#rsstudio`.
9. **S9** Validar la configuración de FastAPI al iniciar y emitir telemetría JSON sanitizada con correlación, latencia, consumo y resultado HTTP.
10. **S10** Validar en el índice la presencia y navegación del contexto técnico, y bloquear archivos de entorno privados versionados incluso si el escáner no reconoce secretos.
11. **S11** Dejar la revisión local alineada con su rama publicada y documentar qué prueba activa cada regla. Mantener aplazada la evaluación real del modelo.

## Tasks

- [x] **T1** S2 · API, contratos, idempotencia y tipado · delegado; corrección acotada inline · 6 pruebas HTTP y revalidación independiente · Risk items 2 y 4.
- [x] **T2** S2, S4 · Cliente tipado, reintentos y modo demo visible · delegado · pruebas de cliente y recorrido Vite–FastAPI verificados.
- [x] **T3** S1, S2 · Hooks activos en el clon, workflow preparado y cabeceras versionadas · delegado; ajustes acotados inline · `actionlint`, Gitleaks y auditorías verificados · Risk item 5.
- [x] **T4** S3 · Reglas de AI Engineering, instrucciones de operación y verificación del benchmark simulado · inline · 9 casos, control de regresión sin escrituras implícitas.
- [x] **T5** S5 · Verificación por commit de punta y regresiones del hook · delegado · 6 casos en repositorios temporales y prueba completa con dependencias reales · Risk item 5.
- [x] **T6** S6 · Resultado de CI, contrato web–API y contexto de verificación · inline · 64 combinaciones de CI, prueba HTTP y suite compartida · Risk item 5.
- [x] **T7** S7 · Evaluación de visión y métricas · delegado · `89d185c`, `07609b1`, `18d73c5` · cinco casos offline y verificación independiente · Risk item 2.
- [x] **T8** S8 · Flujo móvil y estabilidad visual · delegado · `26b7781` · Chromium probó contrato HTTP, CLS y enlace · Risk item 5.
- [x] **T9** S9 · Configuración y telemetría del backend · delegado · `86c2a9a` · 16 pruebas y verificación independiente · Risk item 2.
- [ ] **T10** S6–S9 · Validación integrada y entrega mediante cadena de PRs sobre rama de integración · Risk item 5.
- [x] **T11** S10 · Validación ejecutable del contexto y archivos de entorno · delegado · tres regresiones de índice y doce pruebas Node · Risk items 2 y 5.
- [ ] **T12** S11 · Contexto operativo, publicación y sincronización local · inline · Risk item 5.

## Log

- **L1** La entrega combina controles de desarrollo versionados, protección de la API y reglas de AI Engineering.
- **L2** Los controles versionados se verifican localmente. El despliegue requiere un destino, una sesión y autorización específicos.
- **L3** El árbol inicial incluye el rediseño y el prototipo sin commits. Las comprobaciones cubren el árbol de trabajo y el registro identifica las superficies verificadas.
- **L4** La instalación de verificación usa dependencias fijadas en los lockfiles.
- **L5** La verificación independiente reprodujo un JPEG truncado aceptado. Se agregó decodificación después de comprobar dimensiones. El POST responde 400 y deja disponible la clave para la versión íntegra. El ensayo independiente confirmó un solo registro tras repetirla.
- **L6** Las auditorías detectaron avisos en Pillow 12.3.0 y Ajv 6.12.6. Se actualizaron a Pillow 13.0.0 y Ajv 6.15.0. La auditoría actualizada reportó cero avisos conocidos en ambas cadenas.
- **L7** Pasaron `npm run verify`, `actionlint`, Gitleaks sobre historial y archivos candidatos, y el ensayo de Vite a FastAPI. El hook bloqueó un secreto sintético con redacción e índice intacto. El instalador se ejecutó dos veces y `core.hooksPath` quedó en `.githooks`. Dos empaquetados del mismo input produjeron bytes idénticos y `sha256sum --check` validó ambas entradas del manifiesto local.
- **L8** Quedan pendientes la ejecución del workflow en GitHub, la configuración remota de protección y la prueba del destino productivo. El preflight nativo devolvió `immutable_review_transport_unsupported` sin iniciar una transacción. El árbol conserva trabajo previo sin commits; las verificaciones no incluyen envío de WhatsApp, inferencia real ni despliegue.
- **L9** El hook original escanea los commits del push y ejecuta las pruebas sobre el árbol abierto. El nuevo control debe verificar el contenido de los commits seleccionados, incluso cuando el árbol abierto tenga cambios.
- **L10** El hook previo falló en los cinco casos iniciales. El hook actualizado pasó seis casos en repositorios temporales. Un commit de prueba con los lockfiles del proyecto pasó `npm run verify` desde un clon aislado aunque el árbol de origen tenía código inválido sin commit y un `.env` de prueba.
- **L11** El cliente validó la respuesta real de FastAPI por Vite y obtuvo el mismo resultado al repetir la clave. El control final de CI aprobó solo la combinación de éxito de los tres trabajos evaluados. `npm run verify` pasó en el árbol local y en el commit de prueba.
- **L12** El hook se ejecuta localmente mediante `.githooks`. La ejecución de GitHub Actions y el uso de `RS Studio Quality Gate` como check obligatorio en `main` quedan pendientes de configuración en el repositorio remoto.
- **L13** La prueba móvil reprodujo un desplazamiento del diálogo de 34,55 px; con el marco fijo pasó los límites de 2 px y CLS 0,10. El flujo conservó la etiqueta `#rsstudio`, el servicio y la referencia de la recomendación.
- **L14** Las pruebas independientes comprobaron que el evaluador rechaza redirecciones y rutas externas, y que FastAPI conserva la base y el contenido del replay al rechazar claves que entran en conflicto. La ejecución real de visión requiere un conjunto autorizado y credenciales en el entorno de evaluación.
- **L15** La medición visual real queda aplazada. La regresión del evaluador usa el transporte simulado y el recorrido web usa la API de demostración.
