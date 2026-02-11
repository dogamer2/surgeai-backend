export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(request),
      });
    }

    if (!url.pathname.startsWith("/api/")) {
      return new Response("Not found", { status: 404, headers: corsHeaders(request) });
    }

    if (!env.BACKEND_URL) {
      return new Response("BACKEND_URL is not configured", {
        status: 500,
        headers: corsHeaders(request),
      });
    }

    const target = new URL(url.pathname + url.search, ensureTrailingSlash(env.BACKEND_URL));
    const outboundHeaders = new Headers(request.headers);
    outboundHeaders.set("x-forwarded-host", url.host);
    outboundHeaders.set("x-forwarded-proto", url.protocol.replace(":", ""));

    const upstreamResponse = await fetch(target.toString(), {
      method: request.method,
      headers: outboundHeaders,
      body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
      redirect: "manual",
    });

    const responseHeaders = new Headers(upstreamResponse.headers);
    applyCors(responseHeaders, request);
    return new Response(upstreamResponse.body, {
      status: upstreamResponse.status,
      statusText: upstreamResponse.statusText,
      headers: responseHeaders,
    });
  },
};

function ensureTrailingSlash(baseUrl) {
  return baseUrl.endsWith("/") ? baseUrl : baseUrl + "/";
}

function corsHeaders(request) {
  const headers = new Headers();
  applyCors(headers, request);
  return headers;
}

function applyCors(headers, request) {
  const origin = request.headers.get("origin");
  if (origin) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Vary", "Origin");
  } else {
    headers.set("Access-Control-Allow-Origin", "*");
  }
  headers.set("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization, x-user-id, x-session-id");
}
