#!/usr/bin/env -S deno run -A --unstable-kv

import { Command } from "@cliffy/command";
import { initProject } from "./commands/init.ts";
import { startRepl } from "./commands/dev.ts";
import { generateEntity, generateService, generateController, generateMigration } from "./commands/generate.ts";
import { dbCommand } from "./commands/db.ts";
import { DockerManager } from "./core/docker.ts";

const dockerManager = new DockerManager();

const program = new Command()
  .name("link-start")
  .description("CLI para generar proyectos DDD + Fresh con Deno")
  .version("1.0.0")
  .example("link-start init my-project", "Crear un nuevo proyecto")
  .example("link-start dev", "Iniciar modo interactivo")
  .example("link-start entity User", "Generar una entidad")
  .example("link-start db init", "Inicializar base de datos")
  .example("link-start docker up", "Iniciar contenedores");

program
  .command("init", "Inicializar un nuevo proyecto")
  .arguments("<project-name>")
  .action(async (_options, projectName: string) => {
    await initProject(projectName);
  });

program
  .command("dev", "Iniciar modo interactivo (REPL)")
  .action(async () => {
    await startRepl();
  });

program
  .command("entity", "Generar una entidad de dominio")
  .arguments("<name>")
  .action(async (_options, name: string) => {
    await generateEntity(name, []);
  });

program
  .command("service", "Generar un servicio de aplicación")
  .arguments("<name>")
  .option("-e, --entity <entity:string>", "Nombre de la entidad")
  .action(async (options, name: string) => {
    await generateService(name, options.entity);
  });

program
  .command("controller", "Generar un controlador de presentación")
  .arguments("<name>")
  .option("-e, --entity <entity:string>", "Nombre de la entidad")
  .action(async (options, name: string) => {
    await generateController(name, options.entity);
  });

program
  .command("migration", "Generar una migración de base de datos")
  .arguments("<name>")
  .action(async (_options, name: string) => {
    await generateMigration(name);
  });

program
  .command("db:setup", "Inicializar base de datos")
  .description("Crear estructura de directorios y archivo de base de datos")
  .action(async () => {
    const { initDatabase } = await import("./commands/db.ts");
    await initDatabase(Deno.cwd());
  });

program
  .command("db:migrate", "Ejecutar migraciones")
  .description("Ejecutar migraciones de base de datos pendientes")
  .action(async () => {
    const { runMigrations } = await import("./commands/db.ts");
    await runMigrations(Deno.cwd());
  });

program
  .command("db:seed", "Poblar datos de prueba")
  .description("Ejecutar seeds para poblar la base de datos")
  .action(async () => {
    const { seedDatabase } = await import("./commands/db.ts");
    await seedDatabase(Deno.cwd());
  });

program
  .command("docker:up", "Iniciar contenedores")
  .action(async () => {
    await dockerManager.up();
  });

program
  .command("docker:down", "Detener contenedores")
  .action(async () => {
    await dockerManager.down();
  });

program
  .command("docker:build", "Construir imagen Docker")
  .action(async () => {
    await dockerManager.build();
  });

program
  .command("docker:logs", "Ver logs de contenedores")
  .action(async () => {
    await dockerManager.logs();
  });

program
  .command("docker:create", "Generar docker-compose.yml")
  .description("Generar archivo docker-compose.yml")
  .action(async () => {
    await dockerManager.generateDockerCompose();
  });

program.parse(Deno.args);
