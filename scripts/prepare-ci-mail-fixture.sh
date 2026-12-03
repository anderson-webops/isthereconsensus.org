#!/usr/bin/env bash
set -euo pipefail

if [[ "${GITHUB_ACTIONS:-}" != true || "${RUNNER_ENVIRONMENT:-}" != github-hosted ]]; then
  printf '%s\n' 'The mail readiness fixture requires an ephemeral GitHub-hosted runner.' >&2
  exit 1
fi

if [[ -e /usr/sbin/sendmail || -L /usr/sbin/sendmail ]]; then
  test -x /usr/sbin/sendmail
  exit 0
fi

fixture="$(mktemp)"
trap 'rm -f -- "$fixture"' EXIT
printf '%s\n' '#!/bin/sh' 'exit 69' > "$fixture"
sudo install -o root -g root -m 0755 -- "$fixture" /usr/sbin/sendmail
