import { logoWithTagline } from "../utils/logo.ts";
import { Input } from "@cliffy/prompt";

export async function startRepl(): Promise<void> {
  console.clear();
  console.log(logoWithTagline);
  console.log("\n  Modo interactivo iniciado. Escribe 'help' para ver comandos.\n");

  const commands: Record<string, string> = {
    help: "Muestra esta ayuda",
    init: "Crear un nuevo proyecto (Usage: init <nombre-proyecto>)",
    generate: "Generar código (Usage: generate <tipo> <nombre>)",
    exit: "Salir del modo interactivo",
    quit: "Salir del modo interactivo",
  };

  while (true) {
    try {
      const input = await Input.prompt({
        message: "\x1b[36mlink-start>\x1b[0m ",
        suggestions: Object.keys(commands),
      });

      if (!input) continue;

      const trimmed = input.trim().toLowerCase();

      if (trimmed === "exit" || trimmed === "quit") {
        console.log("\n  ¡Hasta luego! 👋\n");
        break;
      }

      if (trimmed === "help") {
        console.log("\n  Comandos disponibles:");
        console.log("  ─────────────────────");
        for (const [cmd, desc] of Object.entries(commands)) {
          console.log(`  \x1b[32m${cmd.padEnd(12)}\x1b[0m ${desc}`);
        }
        console.log("");
        continue;
      }

      if (trimmed === "init" || trimmed.startsWith("init ")) {
        console.log("\n  📁 Usa 'link-start init <nombre-proyecto>' para crear un proyecto.");
        console.log("  Ejemplo: link-start init mi-proyecto\n");
        continue;
      }

      if (trimmed === "generate" || trimmed.startsWith("generate ")) {
        console.log("\n  🔧 Usa 'link-start generate <tipo> <nombre>' para generar código.");
        console.log("  Tipos disponibles: entity, service, controller, migration");
        console.log("  Ejemplo: link-start generate entity Usuario\n");
        continue;
      }

      console.log(`\n  Comando desconocido: ${input}`);
      console.log("  Escribe 'help' para ver los comandos disponibles.\n");
    } catch (error) {
      if (error instanceof Deno.errors.Interrupted) {
        console.log("\n  ¡Hasta luego! 👋\n");
        break;
      }
      throw error;
    }
  }
}
