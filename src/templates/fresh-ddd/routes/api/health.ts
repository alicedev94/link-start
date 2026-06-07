import { Handlers } from "$fresh/server.ts";

export const handler: Handlers = {
  GET(_req) {
    return new Response(
      JSON.stringify({
        status: "ok",
        timestamp: new Date().toISOString(),
        project: "{{PROJECT_NAME}}",
      }),
      {
        headers: { "Content-Type": "application/json" },
      }
    );
  },
};
