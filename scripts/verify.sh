#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

npm run lint
npm run typecheck
npm test
npm exec --no -- eslint src --rule 'no-eval:error' --rule 'no-implied-eval:error' \
  --rule 'no-new-func:error' --rule 'no-script-url:error'

uv run --project backend --locked ruff check --config backend/pyproject.toml --no-cache backend evals
uv run --project backend --locked ruff format --check --config backend/pyproject.toml --no-cache backend evals
uv run --project backend --locked ruff check --config backend/pyproject.toml --no-cache --select S backend/app
uv run --project backend --locked mypy --config-file backend/pyproject.toml --cache-dir=/dev/null \
  backend/app backend/tests evals
PYTHONDONTWRITEBYTECODE=1 uv run --project backend --locked python -m pytest -q -p no:cacheprovider backend/tests evals
npm run test:contract
node_modules/.bin/tsc --noEmit -p tests/e2e/tsconfig.json
npm run test:e2e
PYTHONDONTWRITEBYTECODE=1 uv run --project backend --locked python evals/run_benchmark.py --check

if [[ "${1:-}" == "--ci-dist" ]]; then
  npm run build
else
  build_dir="$(mktemp -d "${TMPDIR:-/tmp}/rs-studio-build.XXXXXX")"
  trap 'rm -rf -- "$build_dir"' EXIT
  npm run build -- --outDir "$build_dir"
fi
