import { Handlers } from "@fresh/runtime";

export interface MiddlewareContext {
  next: () => Promise<Response>;
  params: Record<string, string>;
  route: string;
}

export type Middleware = (
  req: Request,
  ctx: MiddlewareContext,
) => Promise<Response>;

export const corsHeaders: Handlers["GET"] = (req) => {
  const origin = req.headers.get("Origin") || "*";
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
};

export const loggerMiddleware: Middleware = async (req, ctx) => {
  const start = Date.now();
  const response = await ctx.next();
  const duration = Date.now() - start;
  console.log(`${req.method} ${req.url} - ${response.status} - ${duration}ms`);
  return response;
};

export const errorHandler: Middleware = async (req, ctx) => {
  try {
    return await ctx.next();
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
