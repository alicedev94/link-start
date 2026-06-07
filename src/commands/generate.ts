import { Command } from "@cliffy/command";
import * as fs from "@std/fs";
import * as path from "@std/path";
import { capitalize, camelCase } from "../core/template.ts";

const { ensureDir } = fs;
const { join } = path;

async function writeTextFile(path: string, content: string): Promise<void> {
  await Deno.writeTextFile(path, content);
}

interface GenerateOptions {
  name: string;
  fields?: string;
}

const entityTemplate = (name: string, fields: string[]) => {
  const fieldsStr = fields.length > 0
    ? fields.map(f => `    public ${f}: string;`).join("\n")
    : "    // Add fields here";

  return `import { BaseEntity } from "./base.ts";

export class ${name} extends BaseEntity {
  constructor(
    id?: string,
${fieldsStr}
  ) {
    super(id);
  }

  validate(): boolean {
    // Add validation logic
    return true;
  }
}
`;
};

const serviceTemplate = (name: string, entityName: string) => {
  return `import { ${entityName} } from "../../domain/entities/${camelCase(entityName)}.ts";
import { ${entityName}Repository } from "../../infrastructure/repositories/${camelCase(entityName)}Repository.ts";

export class ${name}Service {
  constructor(private repository: ${entityName}Repository) {}

  async findAll(): Promise<${entityName}[]> {
    return this.repository.findAll();
  }

  async findById(id: string): Promise<${entityName} | null> {
    return this.repository.findById(id);
  }

  async create(data: Partial<${entityName}>): Promise<${entityName}> {
    const entity = new ${entityName}(
      crypto.randomUUID(),
      ...Object.values(data)
    );
    return this.repository.save(entity);
  }

  async update(id: string, data: Partial<${entityName}>): Promise<${entityName}> {
    const existing = await this.repository.findById(id);
    if (!existing) {
      throw new Error("${entityName} not found");
    }
    return this.repository.save({ ...existing, ...data });
  }

  async delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}
`;
};

const controllerTemplate = (name: string, entityName: string) => {
  return `import { Handlers } from "@fresh/runtime";
import { ${name}Service } from "../../application/services/${camelCase(name)}Service.ts";

const service = new ${name}Service();

export const list${name}: Handlers = {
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

export const get${name}: Handlers = {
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

export const create${name}: Handlers = {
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

export const update${name}: Handlers = {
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

export const delete${name}: Handlers = {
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
};

const migrationTemplate = (name: string, tableName: string) => {
  const timestamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0];
  return `export const up = async (db: Deno.Kv) => {
  await db.atomic()
    .set(["migrations", "${timestamp}_create_${tableName}"], { 
      id: "${timestamp}_create_${tableName}",
      name: "create_${tableName}",
      executedAt: new Date().toISOString()
    })
    .commit();

  // Create ${tableName} table
  // Add your SQL schema here
  console.log("Migration ${tableName} up");
};

export const down = async (db: Deno.Kv) => {
  await db.atomic()
    .delete(["migrations", "${timestamp}_create_${tableName}"])
    .commit();

  // Drop ${tableName} table
  console.log("Migration ${tableName} down");
};
`;
};

async function generateEntity(name: string, fields: string[] = []) {
  const dir = join(Deno.cwd(), "src", "domain", "entities");
  await ensureDir(dir);
  
  const fileName = `${camelCase(name)}.ts`;
  const content = entityTemplate(capitalize(name), fields);
  
  await writeTextFile(join(dir, fileName), new TextEncoder().encode(content));
  console.log(`✓ Created ${fileName} in ${dir}`);
}

async function generateService(name: string, entityName?: string) {
  const dir = join(Deno.cwd(), "src", "application", "services");
  await ensureDir(dir);
  
  const entity = entityName || name;
  const fileName = `${camelCase(name)}Service.ts`;
  const content = serviceTemplate(capitalize(name), capitalize(entity));
  
  await writeTextFile(join(dir, fileName), new TextEncoder().encode(content));
  console.log(`✓ Created ${fileName} in ${dir}`);
}

async function generateController(name: string, entityName?: string) {
  const dir = join(Deno.cwd(), "src", "presentation", "controllers");
  await ensureDir(dir);
  
  const entity = entityName || name;
  const fileName = `${camelCase(name)}Controller.ts`;
  const content = controllerTemplate(name, capitalize(entity));
  
  await writeTextFile(join(dir, fileName), new TextEncoder().encode(content));
  console.log(`✓ Created ${fileName} in ${dir}`);
}

async function generateMigration(name: string) {
  const dir = join(Deno.cwd(), "database", "migrations");
  await ensureDir(dir);
  
  const timestamp = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14);
  const fileName = `${timestamp}_${camelCase(name)}.ts`;
  const content = migrationTemplate(name, camelCase(name));
  
  await writeTextFile(join(dir, fileName), new TextEncoder().encode(content));
  console.log(`✓ Created ${fileName} in ${dir}`);
}

export { generateEntity, generateService, generateController, generateMigration };

export const generateCommand = new Command()
  .name("generate")
  .description("Generate code components")
  .example("link-start generate entity User", "Generate an entity")
  .example("link-start generate service User", "Generate a service")
  .example("link-start generate controller User", "Generate a controller")
  .example("link-start generate migration create_users", "Generate a migration");

generateCommand
  .command("entity")
  .description("Generate a domain entity")
  .arguments("<name>")
  .option("-f, --fields <fields:string[]>", "Entity fields")
  .action(async (options, name: string) => {
    const fields = options.fields || [];
    await generateEntity(name, fields);
  });

generateCommand
  .command("service")
  .description("Generate an application service")
  .arguments("<name>")
  .option("-e, --entity <entity:string>", "Entity name")
  .action(async (options, name: string) => {
    await generateService(name, options.entity);
  });

generateCommand
  .command("controller")
  .description("Generate a presentation controller")
  .arguments("<name>")
  .option("-e, --entity <entity:string>", "Entity name")
  .action(async (options, name: string) => {
    await generateController(name, options.entity);
  });

generateCommand
  .command("migration")
  .description("Generate a database migration")
  .arguments("<name>")
  .action(async (_options, name: string) => {
    await generateMigration(name);
  });
