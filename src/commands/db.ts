import { Command } from "@cliffy/command";
import { ensureDir } from "@std/fs";

interface Migration {
  id: string;
  name: string;
  executedAt: string;
}

async function getDb(projectDir: string = Deno.cwd()) {
  const dbPath = `${projectDir}/database/app.db`;
  return await Deno.openKv(dbPath);
}

async function getMigrationsTable(projectDir: string) {
  const db = await getDb(projectDir);
  const migrations: Migration[] = [];
  
  const iter = db.list<Migration>({ prefix: ["migrations"] });
  for await (const res of iter) {
    migrations.push(res.value);
  }
  
  return migrations;
}

export async function runMigrations(projectDir: string) {
  const db = await getDb(projectDir);
  const migrationsDir = `${projectDir}/database/migrations`;
  
  try {
    await ensureDir(migrationsDir);
  } catch {
    // Directory already exists
  }
  
  const executedMigrations = await getMigrationsTable(projectDir);
  const executedIds = new Set(executedMigrations.map(m => m.id));
  
  const files = Deno.readDir(migrationsDir);
  const migrationFiles: string[] = [];
  
  for await (const file of files) {
    if (file.name.endsWith(".ts") && !file.name.endsWith(".gen.ts")) {
      migrationFiles.push(file.name);
    }
  }
  
  migrationFiles.sort();
  
  let count = 0;
  for (const file of migrationFiles) {
    const migrationId = file.replace(".ts", "");
    
    if (!executedIds.has(migrationId)) {
      console.log(`Running migration: ${file}`);
      
      try {
        const module = await import(`file://${migrationsDir}/${file}`);
        if (module.up) {
          await module.up(db);
        }
        
        await db.set(["migrations", migrationId], {
          id: migrationId,
          name: file,
          executedAt: new Date().toISOString(),
        });
        
        console.log(`✓ Applied: ${file}`);
        count++;
      } catch (error) {
        console.error(`✗ Failed: ${file}`, error);
      }
    }
  }
  
  if (count === 0) {
    console.log("No pending migrations");
  } else {
    console.log(`✓ Applied ${count} migration(s)`);
  }
  
  db.close();
}

export async function seedDatabase(projectDir: string) {
  const db = await getDb(projectDir);
  const seedsDir = `${projectDir}/database/seeds`;
  
  try {
    await ensureDir(seedsDir);
  } catch {
    // Directory already exists
  }
  
  const files = Deno.readDir(seedsDir);
  const seedFiles: string[] = [];
  
  for await (const file of files) {
    if (file.name.endsWith(".ts") && !file.name.endsWith(".gen.ts")) {
      seedFiles.push(file.name);
    }
  }
  
  seedFiles.sort();
  
  for (const file of seedFiles) {
    console.log(`Running seed: ${file}`);
    
    try {
      const module = await import(`file://${seedsDir}/${file}`);
      if (module.seed) {
        await module.seed(db);
      }
      console.log(`✓ Seeded: ${file}`);
    } catch (error) {
      console.error(`✗ Failed: ${file}`, error);
    }
  }
  
  db.close();
}

export async function initDatabase(projectDir: string) {
  const dbDir = `${projectDir}/database`;
  const migrationsDir = `${dbDir}/migrations`;
  const seedsDir = `${dbDir}/seeds`;
  
  await ensureDir(dbDir);
  await ensureDir(migrationsDir);
  await ensureDir(seedsDir);
  
  const db = await getDb(projectDir);
  
  await db.set(["_meta", "initialized"], {
    initialized: true,
    at: new Date().toISOString(),
  });
  
  db.close();
  
  console.log("✓ Database initialized");
  console.log(`  - Database: ${dbDir}/app.db`);
  console.log(`  - Migrations: ${migrationsDir}/`);
  console.log(`  - Seeds: ${seedsDir}/`);
}

export const dbCommand = new Command()
  .name("db")
  .description("Gestionar base de datos")
  .example("link-start db init", "Inicializar base de datos")
  .example("link-start db migrate", "Ejecutar migraciones")
  .example("link-start db seed", "Poblar datos de prueba");

dbCommand
  .command("init", "Inicializar base de datos SQLite")
  .description("Crear estructura de directorios y archivo de base de datos")
  .action(async () => {
    await initDatabase(Deno.cwd());
  });

dbCommand
  .command("migrate", "Ejecutar migraciones")
  .description("Ejecutar migraciones de base de datos pendientes")
  .action(async () => {
    await runMigrations(Deno.cwd());
  });

dbCommand
  .command("seed", "Poblar datos de prueba")
  .description("Ejecutar seeds para poblar la base de datos")
  .action(async () => {
    await seedDatabase(Deno.cwd());
  });

dbCommand
  .command("reset", "Resetear base de datos")
  .description("Eliminar y recrear la base de datos")
  .action(async () => {
    const dbPath = `${Deno.cwd()}/database/app.db`;
    try {
      await Deno.remove(dbPath);
      console.log("✓ Database removed");
    } catch {
      // File doesn't exist
    }
    await initDatabase(Deno.cwd());
  });
