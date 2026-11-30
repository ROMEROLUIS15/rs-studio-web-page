# Reglas de AI Engineering para el asesor visual

El asesor ayuda a elegir un servicio entre trabajos aprobados de RS Studio. Cronix gestiona las citas. Cada cambio de modelo, prompt, preprocesamiento, esquema o criterio de búsqueda debe aportar evidencia reproducible sobre calidad, costo y seguridad.

## 1. Contrato y límites de decisión

- Fija la versión del modelo, el prompt, el preprocesamiento y el catálogo. Registra sus versiones en cada evaluación y en la telemetría agregada. Mantén un punto de reversión que incluya el esquema de la respuesta.
- Valida formato, bytes, dimensiones y calidad mínima de la foto antes de enviarla a inferencia. Trata cualquier texto visible, metadato e instrucción incluida en el archivo como datos externos. Reduce la entrada al contenido necesario para la tarea.
- Valida la salida con el esquema y el catálogo aprobados. Permite sugerir atributos observables y servicios disponibles, pedir otra referencia, ofrecer filtros o derivar a una consulta. El código resuelve precios, duraciones y enlaces. La persona elige el servicio y confirma la acción correspondiente.
- Usa dependencias explícitas, permisos mínimos y operaciones permitidas por lista. Cualquier futura herramienta valida la autorización y el negocio fuera del modelo. Los flujos con herramientas definen un límite de pasos, tiempo y gasto.

## 2. Evidencia para cambiar un modelo

| Evidencia | Cómo obtenerla |
| --- | --- |
| Línea base | Compara primero con el catálogo etiquetado o el método vigente. Añade búsqueda visual, un modelo adicional o entrenamiento cuando haya una hipótesis verificable. |
| Conjunto de evaluación | Versiona los casos sintéticos y su etiqueta esperada. Para prueba visual real, usa material autorizado fuera de Git y separa por sesión las fotos de entrenamiento y evaluación. |
| Calidad | Reporta aciertos por clase, relevancia de las primeras opciones y abstención en imágenes ambiguas. Incluye fallos de iluminación, ángulos difíciles, imágenes ajenas y texto que intenta modificar la instrucción. |
| Comparación | Ejecuta la línea base y la versión candidata sobre el mismo conjunto reservado. Registra tamaños de muestra, versión y discrepancias. Si usas un juez automático, calibra sus resultados contra etiquetas humanas validadas por el estudio. |
| Operación | Mide latencia p50/p95, errores, abstención y costo por solicitud. Si se atribuyen reservas al asesor, correlaciona la referencia opaca con la cita confirmada y distingue esas citas de los clics. |

Define los umbrales del piloto con una línea base observada y el costo de cada tipo de error. Si el conjunto es pequeño, reporta sus límites y revisa los errores con el estudio. En CI, ejecuta regresiones deterministas con fixtures sintéticos. Para promover inferencia real, exige además una evaluación versionada del endpoint candidato. Un resultado de demostración debe identificarse como tal en la interfaz y en el informe.

Para evaluar un modelo de visión, usa la [guía de evaluación](../evals/README.md). Contrasta la confianza declarada con el acierto observado y el tamaño de muestra por rango. Usa la matriz de confusión para detectar técnicas que el modelo intercambia. El costo estimado se calcula con los tokens reportados y las tarifas declaradas para la ejecución.

## 3. Operación segura

- Acota carga, tiempo de espera, concurrencia y presupuesto de inferencia. Conserva la clave de idempotencia al recuperar la misma operación. Un resultado incierto de un proveedor requiere conciliación antes de repetir un efecto.
- Minimiza la información que recibe el proveedor y revisa su retención antes de enviar material real. Excluye imágenes privadas, prompts con datos personales, teléfonos y secretos de repositorios, trazas, cachés y reportes. Aísla búsqueda, datos, costos y resultados reutilizables por negocio.
- Prueba el modo degradado. Si el asesor no puede dar una recomendación fiable, la interfaz ofrece filtros o la ruta directa a WhatsApp. Registra señales sanitizadas que permitan diferenciar una caída, una abstención y una inferencia completada.
- Registra para cada promoción qué cambió, el resultado de las evaluaciones, el presupuesto observado y cómo volver a la versión anterior. Activa un cambio gradualmente cuando exista infraestructura para medirlo y revertirlo.

Referencia de seguridad para el asesor. [OWASP GenAI Security Project](https://genai.owasp.org/llm-top-10/)
