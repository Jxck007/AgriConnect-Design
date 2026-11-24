#!/usr/bin/env bash
# Deploy the AgriConnect prototype to Cloudflare Pages.
#
# One-time setup:
#   npm install -g wrangler      # or use npx, no global install needed
#   wrangler login
#
# Access control: Pages deployments are PUBLIC by default. Restrict this
# deployment in the Cloudflare dashboard:
#   Trust & Safety -> Access -> Add an application -> Self-hosted
#   Domain: <your-project>.pages.dev
#   Policy: email OTP (or an allow-list) — free tier covers 50 users.
# Until Access is enabled, treat every deployment URL as sensitive.
set -euo pipefail
cd "$(dirname "$0")"

exec npx wrangler pages deploy public \
  --project-name agriconnect-design \
  --branch main \
  --commit-dirty=true
