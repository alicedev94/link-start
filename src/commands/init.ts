import { ensureDir, copy } from "@std/fs";
import { join } from "@std/path";
import { bold, green, red } from "@std/fmt/colors";

const TEMPLATE_DIR = import.meta.dirname + "/../templates/fresh-ddd";

export async function initProject(projectName: string): Promise<void> {
  if (!projectName) {
    console.error(red("Error: Debes especificar el nombre del proyecto."));
    console.log("Uso: link-start init <nombre-proyecto>");
    Deno.exit(1);
  }

  const projectNameRegex = /^[a-zA-Z][a-zA-Z0-9-_]*$/;
  if (!projectNameRegex.test(projectName)) {
    console.error(red("Error: El nombre del proyecto debe empezar con una letra y solo contener letras, números, guiones o guiones bajos."));
    Deno.exit(1);
  }

  const targetDir = Deno.cwd() + "/" + projectName;

  try {
    await ensureDir(targetDir);
  } catch {
    console.error(red(`Error: El directorio "${projectName}" ya existe.`));
    Deno.exit(1);
  }

  console.log(green(`\n  Creando proyecto: ${bold(projectName)}...\n`));

  await copyTemplate(TEMPLATE_DIR, targetDir, projectName);

  console.log(green(`  ✓ Proyecto "${projectName}" creado exitosamente!\n`));
  console.log("  Próximos pasos:");
  console.log(`    cd ${projectName}`);
  console.log("    deno task start");
  console.log("");
}

async function copyTemplate(src: string, dest: string, projectName: string): Promise<void> {
  for await (const entry of Deno.readDir(src)) {
    const srcPath = join(src, entry.name);
    const destPath = join(dest, entry.name);

    if (entry.isDirectory) {
      await ensureDir(destPath);
      await copyTemplate(srcPath, destPath, projectName);
    } else {
      let content = await Deno.readTextFile(srcPath);
      content = content.replace(/\{\{PROJECT_NAME\}\}/g, projectName);
      await Deno.writeTextFile(destPath, content);
    }
  }
}
