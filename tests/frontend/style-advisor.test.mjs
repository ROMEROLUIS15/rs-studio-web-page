import assert from "node:assert/strict";
import test from "node:test";
import { getGuidedSuggestions, GUIDED_STYLE_CATEGORIES } from "../../src/lib/style-selector.ts";
import { buildWhatsAppBookingUrl } from "../../src/lib/whatsapp.ts";

test("cada acabado guiado resuelve al menos un servicio de la categoría elegida", () => {
  for (const [category, config] of Object.entries(GUIDED_STYLE_CATEGORIES)) {
    for (const finish of config.finishes) {
      const suggestions = getGuidedSuggestions(category, finish.id);
      assert.ok(suggestions.length >= 1, `Faltan sugerencias para ${category}/${finish.id}`);
      for (const service of suggestions) {
        assert.equal(service.category, category);
      }
    }
  }
});

test("distingue servicios agendables en Cronix de servicios de consulta", () => {
  const [rimel] = getGuidedSuggestions("pestanas", "rimel");
  assert.equal(rimel.id, "pestanas-efecto-rimel");
  assert.equal(rimel.cronixName, undefined);

  const [laminado] = getGuidedSuggestions("cejas", "peinado");
  assert.equal(laminado.id, "cejas-laminado");
  assert.equal(laminado.cronixName, "Laminado de Cejas");
});

test("construye enlaces canónicos de WhatsApp con #rsstudio según el origen", () => {
  const direct = new URL(buildWhatsAppBookingUrl({ source: "direct" }));
  assert.equal(direct.origin, "https://wa.me");
  assert.equal(direct.pathname, "/584247093000");
  assert.match(direct.searchParams.get("text") ?? "", /#rsstudio/);

  const booking = new URL(buildWhatsAppBookingUrl({ serviceName: "Laminado de Cejas" }));
  assert.match(booking.searchParams.get("text") ?? "", /agendar una cita para: \*Laminado de Cejas\*/);

  const inquiry = new URL(
    buildWhatsAppBookingUrl({ serviceName: "Henna Brows", source: "service_inquiry" }),
  );
  assert.match(inquiry.searchParams.get("text") ?? "", /precio y duración de \*Henna Brows\*/);
  assert.doesNotMatch(inquiry.searchParams.get("text") ?? "", /agendar/);
});
