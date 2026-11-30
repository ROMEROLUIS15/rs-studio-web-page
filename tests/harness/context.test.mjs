import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const command = fileURLToPath(new URL("../../scripts/check-context.mjs", import.meta.url));
const documents = [
  "TASKS.md",
  "docs/engineering-standards.md",
  "docs/ai-engineering.md",
  "docs/validation-harness.md",
];
const navigation = documents.map((path) => `[Guía](${path})`).join("\n");

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), "rs-context-test-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const env = { ...process.env };
  const localVariables = execFileSync("git", ["rev-parse", "--local-env-vars"], { encoding: "utf8" });
  for (const name of localVariables.trim().split("\n")) delete env[name];
  env.GIT_CONFIG_GLOBAL = "/dev/null";
  env.GIT_CONFIG_NOSYSTEM = "1";
  const git = (...args) => execFileSync("git", args, { cwd, env, encoding: "utf8" });
  git("init", "--quiet");
  mkdirSync(join(cwd, "docs"));
  const write = (path, content) => writeFileSync(join(cwd, path), content);
  write("AGENTS.md", navigation);
  for (const path of documents) write(path, "# Contexto\n");
  write(".env.example", "EXAMPLE=demo\n");
  git("add", ".");

  return {
    cwd,
    git,
    write,
    check: () => {
      const indexBefore = git("ls-files", "--stage");
      const result = spawnSync(process.execPath, [command], { cwd, env, encoding: "utf8" });
      assert.ifError(result.error);
      assert.equal(git("ls-files", "--stage"), indexBefore);
      return result;
    },
  };
}

test("acepta los documentos enlazados y el ejemplo versionado de entorno", (t) => {
  const { check, write } = fixture(t);
  write(".env", "local");
  write("AGENTS.md", "Cambio local sin preparar.");
  const result = check();
  assert.equal(result.status, 0, result.stderr);
});

test("rechaza archivos privados en el índice aunque no existan en el árbol de trabajo", (t) => {
  const { check, cwd, git, write } = fixture(t);
  for (const path of [".env", "docs/.ENV.production\ncontenido", "docs/.env.example"]) {
    write(path, "VALOR_PRIVADO_SINTETICO");
    git("add", "-f", "--", path);
    unlinkSync(join(cwd, path));
    const result = check();
    assert.equal(result.status, 1);
    assert.match(result.stderr, /archivos de entorno privados/i);
    assert.doesNotMatch(result.stderr, /VALOR_PRIVADO_SINTETICO|contenido/);
    git("rm", "-f", "--cached", "--", path);
  }
});

test("rechaza un documento sin preparar o un enlace roto en AGENTS.md preparado", (t) => {
  const { check, git, write } = fixture(t);
  const target = "docs/validation-harness.md";
  git("rm", "--cached", target);
  let result = check();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /docs\/validation-harness\.md/);

  git("add", target);
  write("AGENTS.md", `${navigation.replace(target, "docs/inexistente.md")}\n<!-- [Guía](${target}) -->`);
  git("add", "AGENTS.md");
  write("AGENTS.md", navigation);
  result = check();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /AGENTS\.md.*docs\/validation-harness\.md/);
});
