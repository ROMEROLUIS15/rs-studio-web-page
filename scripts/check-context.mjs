import { execFileSync } from "node:child_process";

const agentGuide = "AGENTS.md";
const requiredTargets = [
  "TASKS.md",
  "docs/engineering-standards.md",
  "docs/ai-engineering.md",
  "docs/validation-harness.md",
];
const sample = ".env.example";

function git(args, cwd) {
  return execFileSync("git", ["--no-replace-objects", ...args], {
    cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"],
  });
}

function checkIndex() {
  const root = git(["rev-parse", "--show-toplevel"]).replace(/\n$/, "");
  const entries = git(["ls-files", "--stage", "-z"], root).split("\0").filter(Boolean);
  const stagedFiles = new Map();

  for (const entry of entries) {
    const separator = entry.indexOf("\t");
    const [mode, oid, stage] = entry.slice(0, separator).split(" ");
    const path = entry.slice(separator + 1);
    const isRegularFile = stage === "0" && (mode === "100644" || mode === "100755");

    if (
      path.split("/").some((component) => /^\.env(?:\.|$)/i.test(component))
      && !(path === sample && isRegularFile)
    ) {
      return "Se detectaron archivos de entorno privados en el índice. Conserva solo .env.example en la raíz.";
    }
    if (isRegularFile) stagedFiles.set(path, oid);
  }

  const missing = [agentGuide, ...requiredTargets].filter((path) => !stagedFiles.has(path));
  if (missing.length > 0) return `Faltan documentos de contexto en el índice. Prepara ${missing.join(", ")}.`;

  const instructions = git(["cat-file", "blob", stagedFiles.get(agentGuide)], root)
    .replace(/<!--[\s\S]*?(?:-->|$)/g, "");
  const links = new Set(
    Array.from(instructions.matchAll(/(?<!!)\[[^\]\n]+\]\((?:\.\/)?([^\s)#]+)(?:#[^\s)]*)?\)/g), (match) => match[1]),
  );
  const missingLinks = requiredTargets.filter((target) => !links.has(target));
  if (missingLinks.length > 0) return `${agentGuide} debe enlazar ${missingLinks.join(", ")}.`;
}

try {
  const error = checkIndex();
  if (error) {
    console.error(error);
    process.exitCode = 1;
  }
} catch {
  console.error("No se pudo comprobar el contexto en el índice de Git.");
  process.exitCode = 1;
}
