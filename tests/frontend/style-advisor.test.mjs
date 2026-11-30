import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import { analyzeStyle } from "../../src/lib/style-advisor.ts";

const request = { imageBase64: "data:image/png;base64,AAAA", userGoal: "natural" };
const key = randomUUID();
const result = {
  mode: "demo",
  status: "success",
  confidence: 0.89,
  detectedStyle: "Efecto natural",
  category: "pestanas",
  recommendedService: {
    id: "pestanas-clasicas",
    name: "Extensiones clásicas",
    category: "pestanas",
    cronixName: "Extensiones Clásicas",
    description: "Efecto natural",
    basePriceUsd: 20,
    durationMin: 60,
    features: ["Efecto natural"],
    image: "/pestañas.jpeg",
    tags: ["natural"],
  },
  alternativeServices: [],
  reasoning: "Selección por objetivo",
  prepTips: "",
  referenceId: "ref-demo",
  matchedGalleryImages: [{ url: "/pestañas.jpeg", title: "Trabajo del salón" }],
};

test("el reintento envía el mismo cuerpo y clave al endpoint local", async (t) => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    const headers = new Headers(options.headers);
    calls.push({
      url,
      method: options.method,
      key: headers.get("Idempotency-Key"),
      body: JSON.parse(options.body),
      redirect: options.redirect,
    });
    if (calls.length === 1) return new Response(null, { status: 503 });
    if (calls.length === 2) return new Response(null, { status: 409, headers: { "Retry-After": "1" } });
    return Response.json(result);
  });

  await assert.rejects(analyzeStyle(request, key));
  await assert.rejects(analyzeStyle(request, key), /sigue en curso/);
  assert.deepEqual(await analyzeStyle(request, key), result);
  const expected = { url: "/api/analyze-style", method: "POST", key, body: request, redirect: "error" };
  assert.deepEqual(calls, [expected, expected, expected]);
});

test("rechaza resultados sin modo explícito o con precio inválido en opciones", async (t) => {
  const valid = Response.json(result);
  const withoutMode = structuredClone(result);
  delete withoutMode.mode;
  const invalidPrice = {
    ...result,
    alternativeServices: [{ ...result.recommendedService, basePriceUsd: "20" }],
  };
  const responses = [Response.json(withoutMode), Response.json(invalidPrice), valid];
  t.mock.method(globalThis, "fetch", async () => responses.shift());

  await assert.rejects(analyzeStyle(request, key));
  await assert.rejects(analyzeStyle(request, key));
  assert.deepEqual(await analyzeStyle(request, key), result);
});

test("rechaza imágenes externas en una respuesta del asesor", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({
    ...result,
    matchedGalleryImages: [{ url: "//example.invalid/image.png", title: "Imagen externa" }],
  }));

  await assert.rejects(analyzeStyle(request, key));
});
