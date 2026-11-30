import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { createServer } from "vite";
import { analyzeStyle } from "../../src/lib/style-advisor.ts";

const photo = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAIAAADZF8uwAAAAFklEQVR4nGNkYGhgIASYCKoYVTQAigDzDACYdFSLnAAAAABJRU5ErkJggg==";

async function apiAddress(process, signal) {
  process.stderr.setEncoding("utf8");
  return new Promise((resolve, reject) => {
    let buffer = "";
    process.stderr.on("data", (chunk) => {
      buffer = (buffer + chunk).slice(-4096);
      const match = buffer.match(/Uvicorn running on (http:\/\/127\.0\.0\.1:\d+)/);
      if (match) resolve(match[1]);
    });
    process.once("error", reject);
    process.once("exit", (code) => reject(new Error(`FastAPI terminó durante el arranque (${code}).`)));
    signal.addEventListener("abort", () => reject(signal.reason), { once: true });
  });
}

test("el cliente valida la respuesta real de FastAPI a través del proxy de Vite", { timeout: 20_000 }, async (t) => {
  const scratch = await mkdtemp(join(tmpdir(), "rs-web-api-"));
  const backend = spawn("uv", [
    "run", "--project", "backend", "--locked", "uvicorn", "backend.app.main:app",
    "--host", "127.0.0.1", "--port", "0", "--no-access-log",
  ], {
    env: {
      ...process.env,
      RS_STUDIO_ENVIRONMENT: "development",
      RS_STUDIO_NAMESPACE: "rs-studio",
      RS_STUDIO_ALLOWED_ORIGINS: "",
      RS_STUDIO_IDEMPOTENCY_DB: join(scratch, "idempotency.sqlite3"),
    },
    stdio: ["ignore", "ignore", "pipe"],
  });
  const closed = new Promise((resolve) => backend.once("close", resolve));
  const previousTarget = process.env.RS_STUDIO_API_PROXY_TARGET;
  let vite;
  try {
    process.env.RS_STUDIO_API_PROXY_TARGET = await apiAddress(backend, AbortSignal.timeout(10_000));
    vite = await createServer({
      mode: "test",
      logLevel: "error",
      cacheDir: join(scratch, "vite"),
      server: { port: 0, hmr: false, watch: null },
    });
    await vite.listen();
    const address = vite.httpServer?.address();
    assert.ok(address && typeof address !== "string");

    const base = `http://127.0.0.1:${address.port}`;
    const realFetch = globalThis.fetch;
    t.mock.method(globalThis, "fetch", (path, options) => {
      assert.equal(path, "/api/analyze-style");
      return realFetch(new URL(path, base), options);
    });

    const key = randomUUID();
    const payload = { imageBase64: photo, userGoal: "natural" };
    const first = await analyzeStyle(payload, key);
    assert.equal(first.mode, "demo");
    assert.ok(first.recommendedService.cronixName);
    assert.deepEqual(await analyzeStyle(payload, key), first);
  } finally {
    if (previousTarget === undefined) delete process.env.RS_STUDIO_API_PROXY_TARGET;
    else process.env.RS_STUDIO_API_PROXY_TARGET = previousTarget;
    backend.kill();
    await Promise.all([closed, vite?.close()]);
    await rm(scratch, { recursive: true, force: true });
  }
});
