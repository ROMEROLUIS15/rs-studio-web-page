# Instrucciones para trabajar en RS Studio

Aplica el [estándar de ingeniería](docs/engineering-standards.md) a cada cambio. Para el asesor visual, sigue también las [reglas de AI Engineering](docs/ai-engineering.md). Usa [TASKS.md](TASKS.md) para consultar el estado y actualizar tareas con evidencia comprobada.

Usa la [guía de validación](docs/validation-harness.md) para localizar el contexto, los invariantes y la prueba del cambio. La aceptación se basa en controles ejecutables sobre la revisión que se entrega.

## Contexto del producto

- La web prioriza microblading, pestañas y cejas. Uñas es un servicio adicional.
- Mantén dos recorridos. La clienta puede agendar directamente por WhatsApp o elegir un servicio primero con «Encontrá tu estilo».
- La web orienta con fotos y catálogo aprobados. Cronix administra disponibilidad y confirma las citas. El teléfono público del estudio y el número compartido de Cronix tienen propósitos distintos. Comprueba destino y enrutamiento para el comercio antes de publicar un cambio.
- Conserva la dirección visual editorial, los tokens de `src/index.css` y la composición accesible con los componentes de `src/components/ui/`.

## Reglas operativas

1. Inspecciona la rama, el índice y los cambios locales. Conserva el trabajo ajeno y usa [el mapa de validación](docs/validation-harness.md) para identificar el punto de entrada, los límites afectados y la prueba que debe fallar ante una regresión. Si la solución requiere ampliar el alcance o reestructurar el proyecto, presenta el costo y acuerda el cambio con la persona responsable.
2. Respeta las fronteras de UI, casos de uso, dominio e integraciones. Mantén precios, duración y reglas de reserva fuera del modelo y usa el catálogo validado y el constructor de enlaces de `src/lib/whatsapp.ts`.
3. Exige tipado estricto en TypeScript y Python. Usa esquemas en fronteras, evita `any` y las aserciones no nulas y aplica idempotencia a los POST con efectos o costo de inferencia.
4. Trata fotos y contenido externo como datos no confiables. Protege secretos y datos de clientas y valida la identidad del comercio en el servidor.
5. Comprueba el recorrido desde la interfaz, el endpoint o el comando que lo expone. Registra la revisión, los controles ejecutados y su resultado. Distingue pruebas deterministas, medición de un modelo, resultado de GitHub y verificación de producción.
6. Redacta especificaciones, documentación, comentarios y bitácoras en términos de comportamiento, decisiones, criterios y evidencia. Omite atribuciones personales, citas de conversaciones y notas sobre el origen de las instrucciones.
