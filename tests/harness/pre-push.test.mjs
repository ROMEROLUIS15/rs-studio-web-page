import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import {
  chmodSync, copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = fileURLToPath(new URL("../../", import.meta.url));
const zeros = "0".repeat(40);

function fixture(t, objectFormat = "sha1") {
  const temp = mkdtempSync(join(tmpdir(), "rs-pre-push-test-"));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const repo = join(temp, "source");
  const bin = join(temp, "bin");
  const scratch = join(temp, "validation");
  const trace = join(temp, "trace");
  for (const path of [repo, bin, scratch]) mkdirSync(path);
  writeFileSync(trace, "");
  const env = { ...process.env, GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1" };
  for (const key of execFileSync("git", ["rev-parse", "--local-env-vars"], { encoding: "utf8" }).trim().split("\n")) {
    if (key !== "GIT_CONFIG_GLOBAL" && key !== "GIT_CONFIG_NOSYSTEM") delete env[key];
  }
  const git = (...args) => execFileSync("git", ["-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", ...args], {
    cwd: repo,
    env,
    encoding: "utf8",
  }).trim();
  git("init", "--quiet", "--initial-branch=main", `--object-format=${objectFormat}`);
  mkdirSync(join(repo, "scripts"));
  copyFileSync(join(root, "scripts/scan-secrets.sh"), join(repo, "scripts/scan-secrets.sh"));
  writeFileSync(join(repo, ".gitattributes"), "marker export-ignore\n");
  mkdirSync(join(repo, "backend"));
  const record = (marker) => {
    writeFileSync(join(repo, "marker"), marker);
    writeFileSync(join(repo, "package-lock.json"), marker);
    writeFileSync(join(repo, "backend/uv.lock"), marker);
    git("add", ".");
    git("-c", "core.hooksPath=/dev/null", "commit", "--quiet", "-m", `fixture ${marker}`);
    return git("rev-parse", "HEAD");
  };
  const good = record("good");
  const bad = record("bad");
  writeFileSync(join(repo, ".env"), "fixture=dirty\n");
  writeFileSync(join(repo, "marker"), "dirty");
  writeFileSync(join(repo, "package-lock.json"), "dirty");
  writeFileSync(join(repo, "backend/uv.lock"), "dirty");

  const executable = (name, body) => {
    const path = join(bin, name);
    writeFileSync(path, `#!/usr/bin/env bash\nset -euo pipefail\n${body}\n`);
    chmodSync(path, 0o755);
  };
  executable("gitleaks", 'printf "scan|%s\\n" "$*" >> "$RS_FIXTURE_TRACE"; exit "${RS_SCAN_EXIT:-0}"');
  executable("npm", [
    'printf "npm|%s|%s|%s\\n" "$*" "$(git rev-parse HEAD)" "$(cat marker)" >> "$RS_FIXTURE_TRACE"',
    'test ! -e .env',
    'case "$1" in',
    '  ci) test "$(cat package-lock.json)" = "$(cat marker)"; exit "${RS_NPM_EXIT:-0}" ;;',
    '  run) test "$2" = verify; test "$(cat marker)" = good ;;',
    '  *) exit 9 ;;',
    'esac',
  ].join("\n"));
  executable("uv", [
    'printf "uv|%s|%s|%s\\n" "$*" "$(git rev-parse HEAD)" "$(cat marker)" >> "$RS_FIXTURE_TRACE"',
    'test ! -e .env',
    'test "$(cat backend/uv.lock)" = "$(cat marker)"',
    'exit "${RS_UV_EXIT:-0}"',
  ].join("\n"));
  const run = (input, overrides = {}) => {
    const before = git("status", "--porcelain");
    const index = readFileSync(join(repo, ".git/index"));
    const config = readFileSync(join(repo, ".git/config"));
    const refs = git("show-ref");
    writeFileSync(trace, "");
    const result = spawnSync("bash", [join(root, ".githooks/pre-push"), "origin", "unused"], {
      cwd: repo,
      input,
      env: {
        ...env,
        PATH: `${bin}:${env.PATH}`,
        TMPDIR: scratch,
        GIT_DIR: join(repo, ".git"),
        GIT_WORK_TREE: repo,
        RS_FIXTURE_TRACE: trace,
        ...overrides,
      },
      encoding: "utf8",
      timeout: 20_000,
    });
    assert.ifError(result.error);
    assert.equal(git("status", "--porcelain"), before);
    assert.deepEqual(readFileSync(join(repo, ".git/index")), index);
    assert.deepEqual(readFileSync(join(repo, ".git/config")), config);
    assert.equal(git("show-ref"), refs);
    assert.deepEqual(readdirSync(scratch), []);
    return { ...result, trace: readFileSync(trace, "utf8") };
  };
  return { good, bad, git, run };
}

function ref(name, oid, remoteOid = zeros) {
  return `refs/heads/${name} ${oid} refs/heads/${name} ${remoteOid}\n`;
}

test("verifica el commit enviado una vez aunque el árbol local esté sucio y se repita la referencia", (t) => {
  const { good, run } = fixture(t);
  const result = run(ref("one", good) + ref("two", good));
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.trace, /scan\|.*--redact=100/);
  assert.match(result.trace, new RegExp(`npm\\|ci --prefer-offline --no-audit --no-fund\\|${good}\\|good`));
  assert.match(result.trace, new RegExp(`uv\\|sync --project backend --locked\\|${good}\\|good`));
  assert.deepEqual(result.trace.match(/npm\|run verify\|.*/g), [`npm|run verify|${good}|good`]);
});

test("bloquea un commit inválido después de comprobar cada commit previo en su propia copia", (t) => {
  const { good, bad, run } = fixture(t);
  const result = run(ref("good", good) + ref("bad", bad));
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, new RegExp(bad));
  assert.deepEqual(result.trace.match(/npm\|run verify\|.*/g), [
    `npm|run verify|${good}|good`,
    `npm|run verify|${bad}|bad`,
  ]);
});

test("bloquea al fallar escaneo o instalación y señala el commit correspondiente", (t) => {
  const { good, run } = fixture(t);
  for (const fail of ["RS_SCAN_EXIT", "RS_NPM_EXIT", "RS_UV_EXIT"]) {
    const result = run(ref("good", good), { [fail]: "19" });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, new RegExp(good));
    assert.doesNotMatch(result.trace, /npm\|run verify/);
  }
});

test("acepta la eliminación de referencias y rechaza identificadores inválidos sin ejecutar la suite", (t) => {
  const { run } = fixture(t);
  const deletion = run(`(delete) ${zeros} refs/heads/old ${zeros}\n`);
  assert.equal(deletion.status, 0);
  assert.equal(deletion.trace, "");
  const invalid = run(ref("bad", "0"));
  assert.notEqual(invalid.status, 0);
  assert.match(invalid.stderr, /identificador de revisión válido/);
  assert.equal(invalid.trace, "");
});

test("valida un tag anotado por su commit y deduplica referencias", (t) => {
  const { good, git, run } = fixture(t);
  git("tag", "-a", "fixture", "-m", "fixture", good);
  const tag = git("rev-parse", "refs/tags/fixture");
  const result = run(ref("branch", good) + `refs/tags/fixture ${tag} refs/tags/fixture ${zeros}\n`);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.trace.match(/npm\|run verify\|.*/g), [`npm|run verify|${good}|good`]);
});

test("comprueba identificadores completos cuando el repositorio usa SHA-256", (t) => {
  const { good, run } = fixture(t, "sha256");
  const remoteOid = "0".repeat(64);
  const abbreviated = run(ref("good", good.slice(0, 40), remoteOid));
  assert.notEqual(abbreviated.status, 0);
  assert.equal(abbreviated.trace, "");
  const complete = run(ref("good", good, remoteOid));
  assert.equal(complete.status, 0, complete.stderr);
  assert.deepEqual(complete.trace.match(/npm\|run verify\|.*/g), [`npm|run verify|${good}|good`]);
});
