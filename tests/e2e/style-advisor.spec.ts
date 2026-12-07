import { expect } from "@playwright/test";
import { test } from "./app";

interface LayoutShift extends PerformanceEntry {
  hadRecentInput: boolean;
  value: number;
}

test("distingue las técnicas en el catálogo y consulta servicios sin tarifa confirmada", async ({ page, appUrl }) => {
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    return url.origin === appUrl ? route.continue() : route.abort();
  });
  await page.addInitScript(() => {
    window.open = (url) => {
      if (url) document.documentElement.dataset.bookingUrl = String(url);
      return null;
    };
  });

  await page.goto(`${appUrl}/#services`);
  const catalog = page.locator("#services");
  await expect(catalog.getByRole("heading", { name: "Extensiones Clásicas", exact: true })).toBeVisible();
  await expect(catalog.getByRole("heading", { name: /Híbridas/ })).toHaveCount(0);
  await expect(catalog.getByRole("heading", { name: /Lifting de Pestañas/ })).toBeVisible();
  await expect(catalog.getByRole("heading", { name: "Lamí Brows" })).toBeVisible();

  const lamination = catalog.getByRole("article", { name: "Lamí Brows" });
  await lamination.getByRole("button", { name: /Lamí Brows/ }).tap();
  await lamination.getByRole("button", { name: "Agendar este Servicio" }).tap();
  const booking = new URL((await page.locator("html").getAttribute("data-booking-url")) ?? "");
  expect(booking.origin).toBe("https://wa.me");
  expect(booking.pathname).toBe("/584247093000");
  expect(booking.searchParams.get("text")).toContain("#rsstudio");
  expect(booking.searchParams.get("text")).toContain("agendar una cita para: *Laminado de Cejas*");

  const inquiries = [
    "Extensiones de Pestañas Efecto Rímel",
    "Henna Brows",
    "Depilación y sombreado con henna",
  ];
  for (const name of inquiries) {
    const card = catalog.getByRole("article", { name });
    const inquiry = card.getByRole("button", { name: "Consultar precio y duración" });
    await expect(inquiry).toBeVisible();
    await expect(card.getByText(/^\$|^\d+(?:h| min)/)).toHaveCount(0);
    await expect(card.getByRole("button", { name: /Agendar/ })).toHaveCount(0);
    await inquiry.tap();
    const captured = await page.locator("html").getAttribute("data-booking-url");
    const url = new URL(captured ?? "");
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/584247093000");
    expect(url.searchParams.get("text")).toContain("#rsstudio");
    expect(url.searchParams.get("text")).toContain(`precio y duración de *${name}*`);
    expect(url.searchParams.get("text")).not.toContain("agendar");
  }
});

test("sugiere acabados en la guía de estilo y prepara consulta o reserva estable en móvil", async ({ page, appUrl }) => {
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    return url.origin === appUrl ? route.continue() : route.abort();
  });
  await page.addInitScript(() => {
    window.open = (url) => {
      if (url) document.documentElement.dataset.bookingUrl = String(url);
      return null;
    };
  });

  await page.goto(appUrl);
  const openAdvisor = page.getByRole("main").getByRole("button", { name: "Encontrá tu estilo" }).first();
  await openAdvisor.tap();
  const dialog = page.getByRole("dialog", { name: "Encontrá tu Estilo Ideal" });
  await expect(dialog).toBeVisible();

  const before = await dialog.evaluate(async (element) => {
    await document.fonts.ready;
    await Promise.all(element.getAnimations().map((animation) => animation.finished));
    return { start: performance.now(), top: element.getBoundingClientRect().top };
  });

  await dialog.getByRole("button", { name: "Pestañas", exact: true }).tap();
  await dialog.getByRole("button", { name: "Definición tipo rímel" }).tap();
  await expect(dialog.getByRole("heading", { name: "Extensiones de Pestañas Efecto Rímel" })).toBeVisible();
  await dialog.getByRole("button", { name: "Consultar Extensiones de Pestañas Efecto Rímel por WhatsApp" }).tap();
  const inquiry = new URL((await page.locator("html").getAttribute("data-booking-url")) ?? "");
  expect(inquiry.origin).toBe("https://wa.me");
  expect(inquiry.pathname).toBe("/584247093000");
  expect(inquiry.searchParams.get("text")).toContain("#rsstudio");
  expect(inquiry.searchParams.get("text")).toContain("precio y duración de *Extensiones de Pestañas Efecto Rímel*");

  await dialog.getByRole("button", { name: "Cejas", exact: true }).tap();
  await expect(dialog.getByRole("heading", { name: "Extensiones de Pestañas Efecto Rímel" })).toHaveCount(0);
  await dialog.getByRole("button", { name: "Vello peinado" }).tap();
  await expect(dialog.getByRole("heading", { name: "Lamí Brows" })).toBeVisible();

  const stability = await dialog.evaluate(async (element, start) => {
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    const cls = await new Promise<number>((resolve, reject) => {
      if (!PerformanceObserver.supportedEntryTypes.includes("layout-shift")) {
        reject(new Error("Chromium no expuso las entradas de cambio de diseño."));
        return;
      }
      const entries: LayoutShift[] = [];
      const observer = new PerformanceObserver((list) => entries.push(...list.getEntries() as LayoutShift[]));
      observer.observe({ type: "layout-shift", buffered: true });
      requestAnimationFrame(() => {
        entries.push(...observer.takeRecords() as LayoutShift[]);
        observer.disconnect();
        let max = 0;
        let sum = 0;
        let first = 0;
        let last = 0;
        for (const { startTime, hadRecentInput, value } of entries) {
          if (startTime < start || hadRecentInput) continue;
          if (!sum || startTime - last >= 1_000 || startTime - first >= 5_000) {
            first = startTime;
            sum = 0;
          }
          sum += value;
          last = startTime;
          max = Math.max(max, sum);
        }
        resolve(max);
      });
    });
    return { cls, top: element.getBoundingClientRect().top };
  }, before.start);
  expect(stability.cls).toBeLessThanOrEqual(0.1);
  expect(Math.abs(stability.top - before.top)).toBeLessThanOrEqual(2);

  await dialog.getByRole("button", { name: "Agendar Lamí Brows por WhatsApp" }).tap();
  const booking = new URL((await page.locator("html").getAttribute("data-booking-url")) ?? "");
  expect(booking.origin).toBe("https://wa.me");
  expect(booking.pathname).toBe("/584247093000");
  expect(booking.searchParams.get("text")).toContain("#rsstudio");
  expect(booking.searchParams.get("text")).toContain("agendar una cita para: *Laminado de Cejas*");
  expect(booking.searchParams.get("text")).not.toContain("Ref:");

  await dialog.press("Escape");
  await expect(dialog).toBeHidden();
  await openAdvisor.tap();
  await expect(dialog.getByRole("heading", { name: "Lamí Brows" })).toHaveCount(0);
});
