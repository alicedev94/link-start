import { Handlers } from "@fresh/runtime";

export const routes: Handlers = {
  GET: async (req) => {
    const url = new URL(req.url);
    const path = url.pathname;

    const routes: Record<string, Handlers> = {
      "/api": (await import("./routes/api/health.ts")).handler,
    };

    const handler = routes[path] || routes["/api"];
    return handler.GET ? handler.GET(req) : new Response("Not Found", { status: 404 });
  },
  POST: async (req) => {
    const url = new URL(req.url);
    const path = url.pathname;
    return new Response("Not Found", { status: 404 });
  },
};
