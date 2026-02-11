# Workers Upload Bundle

This is a complete Cloudflare Worker project.

## Deploy
1. `cd cloudflare/workers-upload`
2. `npm install`
3. `npx wrangler secret put BACKEND_URL` (or set in dashboard)
4. `npm run deploy`

The worker proxies `/api/*` to your backend URL.
