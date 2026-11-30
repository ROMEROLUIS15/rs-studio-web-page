# Registro de Tareas del Proyecto (TASKS.md)
> Este archivo centraliza el estado actual, las tareas ejecutadas y los siguientes pasos pendientes para que cualquier agente o desarrollador retome el trabajo con contexto completo.

---

## 📌 Estado General del Proyecto
- **Asesor web:** demostración por objetivo y salida hacia WhatsApp.
- **Regresión de demostración:** nueve fixtures sintéticos.

---

## 📋 Lista de Tareas

### Fase 1: Arquitectura, Catálogo y Contratos de Integración
- [x] **1.1** Definir responsabilidades de web, API y reservas en [AGENTS.md](AGENTS.md).
- [x] **1.2** Definir catálogo público de demostración (`src/data/catalog.ts`):
  - Precios base, duración en minutos, categorías (`pestanas`, `cejas`, `unas`) y tags.
- [x] **1.3** Implementar formateador canónico de WhatsApp (`src/lib/whatsapp.ts`):
  - Inyección del identificador `#rsstudio` para reconocimiento en Cronix.
  - Soporte para origen directo y origen desde el asesor de estilo (`#RefID`).

### Fase 2: Rediseño Visual & UX Editorial ("Quiet Luxury")
- [x] **2.1** Limpieza de deuda técnica CSS en `src/index.css`:
  - Eliminación de bloques `.dark` duplicados.
  - Paleta *Warm Alabaster* (`#FAF8F5`) y acentos *Rose Gold* (`#C59B82`).
- [x] **2.2** Barra de navegación fija con efecto cristal (`src/components/Navbar.tsx`):
  - Enlaces de sección fluidos y botones de llamada rápida.
- [x] **2.3** Rediseño asimétrico de Hero (`src/components/Hero.tsx`):
  - Corrección de typo en correo (`rsstudio.ve@gmail.com`).
  - Doble entrada: *«Agendar por WhatsApp»* (directo) vs. *«Encontrá tu estilo con IA»*.
- [x] **2.4** Catálogo interactivo de servicios (`src/components/Services.tsx`):
  - Pestañas por categoría con duración y precio base visible.
- [x] **2.5** Galería con Lightbox Modal (`src/components/Gallery.tsx`):
  - Eliminación de alertas falsas de navegador (`alert(...)`).
  - Visualizador en alta resolución de trabajos reales con fotos de cejas, pestañas y uñas.
- [x] **2.6** Perfil humanizado de Estefani (`src/components/About.tsx`).
- [x] **2.7** Mapa interactivo de ubicación real (`src/components/Contact.tsx`).
- [x] **2.8** Pie de página institucional (`src/components/Footer.tsx`).

### Fase 3: Asesor Visual Multimodal («Encontrá tu estilo»)
- [x] **3.1** Cliente frontend tipado con salida de contacto si falla el asesor (`src/lib/style-advisor.ts`).
- [x] **3.2** Componente de carga de imagen (`src/components/StyleAdvisor/ImageUploader.tsx`):
  - Drag & drop, cámara móvil, selector de objetivo y preview.
- [x] **3.3** Generative UI con desambiguación (`src/components/StyleAdvisor/RecommendationView.tsx`):
  - Manejo de umbral de confianza ($\ge 0.85$ vs. $< 0.85$).
  - Selector de alternativas y fotos similares de la galería real.
- [x] **3.4** Modal orquestador con animaciones (`src/components/StyleAdvisor/StyleAdvisorModal.tsx`).
- [x] **3.5** Conexión en la página principal (`src/pages/Index.tsx`).

### Fase 4: Backend Python & Contratos Pydantic
- [x] **4.1** Esquemas estrictos de entrada/salida (`backend/app/schemas.py`).
- [x] **4.2** Catálogo de demostración tipado en Python (`backend/app/catalog_data.py`).
- [x] **4.3** Servicio FastAPI con endpoint `/api/analyze-style` (`backend/app/main.py`).

### Fase 5: AI Engineering Rigor (Evals & Portafolio)
- [x] **5.1** Dataset de demostración con fixtures sintéticos positivos y negativos (`evals/dataset.json`).
- [x] **5.2** Script ejecutable de benchmark (`evals/run_benchmark.py`).
- [x] **5.3** Reporte de métricas exportado (`evals/benchmark_results.md`).
- [x] **5.4** Guía de ejecución y verificación en `README.md`.

### Controles de ingeniería

- [x] Hooks locales con escaneo de secretos y verificación compartida. El ensayo bloqueó un secreto sintético con el índice intacto.
- [x] Tipado estricto de Python y pruebas HTTP de contrato, idempotencia y límites de entrada. Pasaron 6 pruebas.
- [x] Cabeceras versionadas para web y API, y workflow validado localmente con `actionlint`.
- [x] [Reglas de AI Engineering](docs/ai-engineering.md) y benchmark de demostración con 9 casos sintéticos.
- [x] Arranque validado y eventos JSON sanitizados de FastAPI. Pasaron 16 pruebas de backend.
- [x] Recorrido móvil en Chromium con Vite y FastAPI, estabilidad de la recomendación y destino de WhatsApp con `#rsstudio`.
- [x] [Evaluación optativa de visión](evals/README.md), con cinco pruebas deterministas del proveedor, el CLI y las métricas.
- [x] Control del contexto y archivos de entorno sobre el índice de Git. Pasaron tres pruebas de regresión y los seis casos del hook de push.
- [ ] Comprobar la ejecución de GitHub Actions, aplicar checks obligatorios y verificar cabeceras y smoke en el entorno autorizado.

---

## 🎯 Tareas Pendientes / Siguientes Pasos
- [ ] **T-1: Validación visual de escritorio:** Revisar la responsividad de la portada y el asesor en escritorio.
- [ ] **T-2: Inferencia visual real:** Integrar el proveedor elegido mediante un adaptador y credenciales del servidor. Verificar la versión candidata con las [reglas de AI Engineering](docs/ai-engineering.md) antes de activarla.
- [ ] **T-3: Prueba de mensajería con Cronix:** Enviar un mensaje de prueba desde un teléfono al WhatsApp oficial (+58 424 709 3000) con el formato `#rsstudio` y verificar la respuesta del bot de Cronix.
- [ ] **T-4: Medición visual real (aplazada):** Cuando se retome, preparar un conjunto etiquetado y autorizado fuera de Git. Ejecutar el [benchmark de visión](evals/README.md) con la versión y tarifas del candidato.
