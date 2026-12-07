import { test as base } from "@playwright/test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "vite";

export const test = base.extend<{ appUrl: string }>({
  // eslint-disable-next-line no-empty-pattern -- Playwright requires fixture parameter destructuring.
  appUrl: async ({}, provide) => {
    const scratch = await mkdtemp(join(tmpdir(), "rs-studio-e2e-"));
    let vite;
    try {
      vite = await createServer({
        mode: "test",
        logLevel: "error",
        cacheDir: join(scratch, "vite"),
        server: {
          hmr: false,
          watch: null,
        },
      });
      await vite.listen(0);
      const address = vite.httpServer?.address();
      if (!address || typeof address === "string") throw new Error("Vite no abrió un puerto TCP.");
      await provide(`http://127.0.0.1:${address.port}`);
    } finally {
      await vite?.close();
      await rm(scratch, { recursive: true, force: true });
    }
  },
});
