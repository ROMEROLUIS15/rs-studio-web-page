#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

node scripts/check-context.mjs
npm run lint
npm run typecheck
npm test
npm exec --no -- eslint src --rule 'no-eval:error' --rule 'no-implied-eval:error' \
  --rule 'no-new-func:error' --rule 'no-script-url:error'
npm run test:e2e

if [[ "${1:-}" == "--ci-dist" ]]; then
  npm run build
else
  build_dir="$(mktemp -d "${TMPDIR:-/tmp}/rs-studio-build.XXXXXX")"
  trap 'rm -rf -- "$build_dir"' EXIT
  npm run build -- --outDir "$build_dir"
fi
