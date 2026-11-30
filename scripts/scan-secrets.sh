#!/usr/bin/env bash
set -euo pipefail

local_gitleaks="$(git rev-parse --path-format=absolute --git-path rs-studio-tools/gitleaks)"
if [[ -x "$local_gitleaks" ]]; then
  scanner="$local_gitleaks"
elif ! scanner="$(command -v gitleaks)"; then
  printf '%s\n' 'Instala Gitleaks y ponlo en PATH para verificar secretos.' >&2
  exit 1
fi

exec "$scanner" git --redact=100 --no-banner "$@" .
