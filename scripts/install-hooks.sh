#!/usr/bin/env bash
set -euo pipefail

if (( $# > 0 )); then
  printf '%s\n' 'Uso: npm run hooks:install'
  [[ $# == 1 && "$1" == --help ]]
  exit
fi

cd "$(git rev-parse --show-toplevel)"
active_path="$(git config --get core.hooksPath || true)"

if [[ "$active_path" == ".githooks" ]]; then
  printf '%s\n' 'Hooks de RS Studio ya configurados.'
  exit 0
fi

if [[ -n "$active_path" ]]; then
  printf '%s\n' 'Git ya tiene un core.hooksPath. Integra los hooks con esa configuración.' >&2
  exit 1
fi

local_gitleaks="$(git rev-parse --path-format=absolute --git-path rs-studio-tools/gitleaks)"
if [[ ! -x "$local_gitleaks" ]] && ! command -v gitleaks >/dev/null 2>&1; then
  printf '%s\n' 'Instala Gitleaks antes de activar los hooks.' >&2
  exit 1
fi

for hook in pre-commit pre-push; do
  if [[ -e "$(git rev-parse --git-path "hooks/$hook")" ]]; then
    printf 'Git ya tiene un hook %s. Integra los hooks existentes primero.\n' "$hook" >&2
    exit 1
  fi
done

git config --local core.hooksPath .githooks
printf '%s\n' 'Hooks de RS Studio configurados en este repositorio.'
