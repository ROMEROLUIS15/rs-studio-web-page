# Evaluación del asesor visual

La regresión sintética verifica reglas con nueve fixtures de texto. La evaluación de visión es optativa y mide la clasificación de Gemini Flash en un conjunto etiquetado fuera de Git.

## Regresión local y CI

```sh
uv run --project backend --locked python evals/run_benchmark.py --check
uv run --project backend --locked python -m pytest -q evals
```

Las pruebas de visión usan un transporte simulado para verificar el contrato, las métricas y el manejo de datos.

## Evaluación de visión con Gemini Flash

1. Prepara un conjunto reservado de imágenes autorizadas, con etiqueta humana conocida y separado por sesión de captura. Incluye técnicas parecidas, fotos ambiguas y ejemplos ajenos al catálogo. Revisa la retención del proveedor y recorta las fotos a la región necesaria antes de incluirlas. [Condiciones de Gemini API](https://ai.google.dev/gemini-api/terms)
2. Crea un manifiesto JSON fuera del repositorio. Cada ruta de imagen es relativa a su carpeta. Las etiquetas son los identificadores del catálogo de la API y `abstain` para fotos ambiguas o ajenas al catálogo.

   ```json
   [
     {"image": "fixtures/001.jpg", "label": "pestanas-clasicas"},
     {"image": "fixtures/002.png", "label": "pestanas-hibridas"},
     {"image": "fixtures/003.webp", "label": "pestanas-volumen-ruso"},
     {"image": "fixtures/004.jpg", "label": "abstain"}
   ]
   ```

3. Configura `GEMINI_API_KEY` como variable de entorno del proceso. Selecciona el identificador del modelo y sus tarifas vigentes en USD por millón de tokens. La tarifa de salida incluye razonamiento. [Precios de Gemini API](https://ai.google.dev/gemini-api/docs/pricing)

   ```sh
   uv run --project backend --locked python -m evals.vision_benchmark \
     --manifest /ruta/privada/etiquetas.json \
     --model "$GEMINI_EVAL_MODEL" \
     --max-requests 30 \
     --input-usd-per-million "$GEMINI_INPUT_RATE" \
     --output-usd-per-million "$GEMINI_OUTPUT_RATE" \
     > /ruta/privada/informe-vision.json
   ```

La evaluación valida el conjunto completo antes del primer envío. Acepta JPEG, PNG y WebP de hasta 4 MiB por archivo. Aplica orientación, redimensiona a 1024 píxeles por lado como máximo y genera JPEG sin metadatos. Envía una imagen por solicitud, con un máximo de 100 solicitudes por corrida, un límite de 1024 tokens de salida y sin reintentos automáticos. Guarda el informe agregado junto al conjunto privado para reproducir el ensayo.

## Lectura del informe

| Métrica | Interpretación |
| --- | --- |
| Matriz de confusión | Filas con etiquetas humanas. Columnas con predicciones, abstenciones y fallos. |
| Confianza ≥0,85 | Cantidad, cobertura sobre todos los casos, precisión observada y diferencia entre confianza media y precisión. |
| Calibración | Diez intervalos de confianza y error de calibración esperado (ECE) ponderado por cantidad. Mide las sugerencias válidas. |
| Latencia | p50/p95 por rango más cercano sobre todos los intentos, desde el envío hasta la validación de la respuesta. |
| Costo | Estimación en centavos de USD por intento con consumo informado. Aplica la tarifa de entrada a todos los tokens de entrada. Los descuentos de caché y los intentos sin consumo informado quedan fuera del cálculo. |

El código de salida es `2` para entrada o configuración inválida y `1` cuando el informe contiene fallos de proveedor o respuesta. Una corrida exitosa produce métricas para decidir si el candidato es apto. La precisión y calibración dependen de la cantidad y representatividad de las etiquetas humanas.
