import { test as base } from "@playwright/test";
import { spawn } from "node:child_process";
import type { ChildProcessByStdio } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { Readable } from "node:stream";
import { createServer } from "vite";

function apiAddress(
  backend: ChildProcessByStdio<null, null, Readable>,
  signal: AbortSignal,
): Promise<string> {
  backend.stderr.setEncoding("utf8");
  return new Promise((resolve, reject) => {
    let buffer = "";
    backend.stderr.on("data", (chunk: string) => {
      buffer = (buffer + chunk).slice(-4096);
      const address = buffer.match(/Uvicorn running on (http:\/\/127\.0\.0\.1:\d+)/)?.[1];
      if (address) resolve(address);
    });
    backend.once("error", reject);
    backend.once("exit", (code) => reject(new Error(`FastAPI terminó durante el arranque (${code}).`)));
    signal.addEventListener("abort", () => reject(signal.reason), { once: true });
  });
}

export const test = base.extend<{ appUrl: string }>({
  // eslint-disable-next-line no-empty-pattern -- Playwright requires fixture parameter destructuring.
  appUrl: async ({}, provide) => {
    const scratch = await mkdtemp(join(tmpdir(), "rs-studio-e2e-api-"));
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
        PYTHONDONTWRITEBYTECODE: "1",
      },
      stdio: ["ignore", "ignore", "pipe"],
    });
    const closed = new Promise((resolve) => backend.once("close", resolve));
    let vite;
    try {
      const target = await apiAddress(backend, AbortSignal.timeout(10_000));
      vite = await createServer({
        mode: "test",
        logLevel: "error",
        cacheDir: join(scratch, "vite"),
        server: {
          hmr: false,
          watch: null,
          proxy: { "/api/": target },
        },
      });
      await vite.listen(0);
      const address = vite.httpServer?.address();
      if (!address || typeof address === "string") throw new Error("Vite no abrió un puerto TCP.");
      await provide(`http://127.0.0.1:${address.port}`);
    } finally {
      backend.kill();
      await Promise.all([closed, vite?.close()]);
      await rm(scratch, { recursive: true, force: true });
    }
  },
});
