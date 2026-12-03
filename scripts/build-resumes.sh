#!/usr/bin/env bash
# Renders the two resumes in resume-src/ to A4 PDFs in public/resume/.
# Needs a Chromium-based browser; set BROWSER to override (default: brave).
# Run `npm ci` first so the Caprasimo font in node_modules is available.
set -euo pipefail
cd "$(dirname "$0")/.."
BROWSER="${BROWSER:-brave}"
for name in fullstack ml; do
  case "$name" in
    fullstack) out="Samuel_Micheal_Pelumi_FullStack_Resume.pdf" ;;
    ml) out="Samuel_Micheal_Pelumi_ML_Engineer_Resume.pdf" ;;
  esac
  "$BROWSER" --headless=new --disable-gpu --no-pdf-header-footer \
    --print-to-pdf="$PWD/public/resume/$out" "file://$PWD/resume-src/$name.html" 2>/dev/null
  echo "wrote public/resume/$out"
done
