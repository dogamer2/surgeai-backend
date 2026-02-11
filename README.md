# Cloudflare Workers Upload Folder

This Worker proxies `/api/*` requests to your backend API domain.

## Files
- `worker.js`: fetch proxy with CORS handling
- `wrangler.toml`: worker config
- `.dev.vars.example`: local dev env example

## Setup
1. Install Wrangler: `npm i -g wrangler`
2. Copy `.dev.vars.example` to `.dev.vars` and set values.
3. Deploy: `wrangler deploy`

## Required secret/env
- `BACKEND_URL` (example: `https://api.yourdomain.com`)
