import { expect } from "@playwright/test";
import { test } from "./app";

interface LayoutShift extends PerformanceEntry {
  hadRecentInput: boolean;
  value: number;
}

const fixture = {
  name: "referencia-sintetica.png",
  mimeType: "image/png",
  buffer: Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAIAAADZF8uwAAAAFklEQVR4nGNkYGhgIASYCKoYVTQAigDzDACYdFSLnAAAAABJRU5ErkJggg==",
    "base64",
  ),
};

test("recomienda una técnica en móvil y genera el enlace de reserva sin saltos", async ({ page, appUrl }) => {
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
  await page.getByRole("main").getByRole("button", { name: "Encontrá tu estilo con IA" }).tap();
  const dialog = page.getByRole("dialog", { name: "Encontrá tu Estilo Ideal" });
  await expect(dialog).toBeVisible();

  const [chooser] = await Promise.all([
    page.waitForEvent("filechooser"),
    dialog.getByRole("button", { name: "Elegir Imagen" }).tap(),
  ]);
  await chooser.setFiles(fixture);
  const preview = dialog.getByRole("img", { name: "Referencia elegida" });
  await expect(preview).toBeVisible();
  await preview.evaluate((image: HTMLImageElement) => image.decode());

  const analyze = dialog.getByRole("button", { name: "Ver sugerencia de demostración" });
  await expect(analyze).toBeEnabled();
  await analyze.scrollIntoViewIfNeeded();
  const before = await dialog.evaluate(async (element) => {
    await document.fonts.ready;
    await Promise.all(element.getAnimations().map((animation) => animation.finished));
    return { start: performance.now(), top: element.getBoundingClientRect().top };
  });

  const [response] = await Promise.all([
    page.waitForResponse((candidate) =>
      candidate.url() === `${appUrl}/api/analyze-style` && candidate.request().method() === "POST"),
    analyze.tap(),
  ]);
  expect(response.status()).toBe(200);
  await expect(dialog.getByText("Resultado de demostración")).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "Extensiones Clásicas (Efecto Rímel)" })).toBeVisible();

  const stability = await dialog.evaluate(async (element, start) => {
    await Promise.all([...element.querySelectorAll("img")].map((image) => image.decode()));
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

  const booking = dialog.getByRole("button", { name: /Agendar este look con Cronix/ });
  const reference = (await booking.textContent())?.match(/#([\da-f-]{36})\)/)?.[1];
  expect(reference).toBeDefined();
  await booking.tap();
  const captured = await page.locator("html").getAttribute("data-booking-url");
  expect(captured).toBeTruthy();
  const url = new URL(captured ?? "");
  expect(url.origin).toBe("https://wa.me");
  expect(url.pathname).toBe("/584247093000");
  expect(url.searchParams.get("text")).toContain("#rsstudio");
  expect(url.searchParams.get("text")).toContain("*Extensiones Clásicas*");
  expect(url.searchParams.get("text")).toContain(`(Ref: #${reference})`);
  await expect(dialog).toBeHidden();
});
