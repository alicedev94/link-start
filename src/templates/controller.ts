export const controllerTemplate = `import { Handlers } from "@fresh/runtime";
import { {{ServiceName}}Service } from "../../application/services/{{camelCaseServiceName}}Service.ts";

const service = new {{ServiceName}}Service();

export const list{{EntityName}}: Handlers = {
  async GET(req) {
    try {
      const entities = await service.findAll();
      return new Response(JSON.stringify(entities), {
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
};

export const get{{EntityName}}: Handlers = {
  async GET(req) {
    try {
      const url = new URL(req.url);
      const id = url.pathname.split("/").pop();
      if (!id) {
        return new Response(JSON.stringify({ error: "ID required" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
      const entity = await service.findById(id);
      if (!entity) {
        return new Response(JSON.stringify({ error: "Not found" }), {
          status: 404,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify(entity), {
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
};

export const create{{EntityName}}: Handlers = {
  async POST(req) {
    try {
      const data = await req.json();
      const entity = await service.create(data);
      return new Response(JSON.stringify(entity), {
        status: 201,
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
};

export const update{{EntityName}}: Handlers = {
  async PUT(req) {
    try {
      const url = new URL(req.url);
      const id = url.pathname.split("/").pop();
      if (!id) {
        return new Response(JSON.stringify({ error: "ID required" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
      const data = await req.json();
      const entity = await service.update(id, data);
      return new Response(JSON.stringify(entity), {
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
};

export const delete{{EntityName}}: Handlers = {
  async DELETE(req) {
    try {
      const url = new URL(req.url);
      const id = url.pathname.split("/").pop();
      if (!id) {
        return new Response(JSON.stringify({ error: "ID required" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
      await service.delete(id);
      return new Response(null, { status: 204 });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
};
`;
