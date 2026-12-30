#!/bin/sh
# Build on Vercel. Prerendering needs Chromium and a few system libraries that
# Vercel's build machine (Amazon Linux) does not have, so they are added first.
set -e

npx vite build
# The empty app page, for addresses that have no prerendered HTML (see vercel.json)
cp dist/index.html dist/app.html

if dnf install -y -q nss nspr atk at-spi2-atk cups-libs libdrm libxkbcommon libXcomposite libXdamage libXfixes libXrandr mesa-libgbm pango cairo alsa-lib >/dev/null 2>&1 \
  && npx playwright install chromium-headless-shell \
  && node scripts/prerender.mjs; then
  node scripts/validate-schemas.mjs
else
  # The site still works without it; pages are then drawn in the visitor's browser only.
  echo "WARNING: prerendering failed. Publishing the site without prerendered pages."
fi
