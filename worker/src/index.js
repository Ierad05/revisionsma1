export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    const allowedOrigins = [env.SITE_ORIGIN, "http://localhost:8000"];
    const allowOrigin = allowedOrigins.includes(origin) ? origin : env.SITE_ORIGIN;

    const corsHeaders = {
      "Access-Control-Allow-Origin": allowOrigin,
      "Access-Control-Allow-Methods": "GET, PUT, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (url.pathname !== "/progress") {
      return new Response(JSON.stringify({ error: "Not found" }), {
        status: 404,
        headers: corsHeaders
      });
    }

    if (request.method === "GET") {
      const data = await env.PROGRESS_KV.get("state");
      return new Response(data || JSON.stringify({ done: [] }), {
        status: 200,
        headers: corsHeaders
      });
    }

    if (request.method === "PUT") {
      try {
        const body = await request.json();
        if (!Array.isArray(body.done)) {
          return new Response(JSON.stringify({ error: "Invalid payload" }), {
            status: 400,
            headers: corsHeaders
          });
        }

        const payload = JSON.stringify({
          done: body.done,
          updated_at: new Date().toISOString()
        });
        await env.PROGRESS_KV.put("state", payload);
        return new Response(payload, { status: 200, headers: corsHeaders });
      } catch {
        return new Response(JSON.stringify({ error: "Invalid JSON" }), {
          status: 400,
          headers: corsHeaders
        });
      }
    }

    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: corsHeaders
    });
  }
};
