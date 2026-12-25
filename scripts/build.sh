#!/usr/bin/env bash
set -eu
mkdir -p dist/server dist/.openai

# Private per-deployment files are not in git. Fall back to safe placeholders
# (an all-zero owner hash matches no email, so nobody gets admin rights).
if [ ! -f .openai/hosting.json ]; then
  echo "note: .openai/hosting.json missing, using the example" >&2
  cp .openai/hosting.example.json .openai/hosting.json
fi
if [ ! -f worker/owner.sha256 ]; then
  echo "note: worker/owner.sha256 missing, building without an owner" >&2
  cp worker/owner.example.sha256 worker/owner.sha256
fi

cp .openai/hosting.json dist/.openai/
python3 scripts/pack.py
