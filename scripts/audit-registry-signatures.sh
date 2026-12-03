#!/usr/bin/env bash
set -euo pipefail

audit_log="$(mktemp)"
trap 'rm -f -- "$audit_log"' EXIT

for attempt in 1 2 3; do
  if npm audit signatures --color=false --prefer-online >"$audit_log" 2>&1; then
    cat "$audit_log"
    exit 0
  else
    audit_exit=$?
  fi

  cat "$audit_log" >&2
  error_codes="$(sed -n 's/^npm error code //p' "$audit_log")"
  if [[ "$attempt" == 3 || "$error_codes" != FETCH_ERROR ]] ||
    ! grep -Eq '^npm error invalid json response body at https://registry\.npmjs\.org/-/npm/v1/attestations/[^[:space:]]+ reason:' "$audit_log"; then
    exit "$audit_exit"
  fi

  printf 'Retrying npm signature verification after an unreadable attestation response (%s/3).\n' "$attempt" >&2
  sleep "$((attempt * 2))"
done
