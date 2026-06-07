import * as fs from "@std/fs";
import * as path from "@std/path";

const { ensureDir, ensureFile, readTextFile, writeFile } = fs;
const { join } = path;

export interface TemplateContext {
  [key: string]: string;
}

export class TemplateEngine {
  private templatesDir: string;

  constructor(templatesDir: string) {
    this.templatesDir = templatesDir;
  }

  async render(templatePath: string, context: TemplateContext): Promise<string> {
    const fullPath = join(this.templatesDir, templatePath);
    let content = await readTextFile(fullPath);

    for (const [key, value] of Object.entries(context)) {
      const regex = new RegExp(`\\{\\{${key}\\}\\}`, "g");
      content = content.replace(regex, value);
    }

    return content;
  }

  async renderString(template: string, context: TemplateContext): Promise<string> {
    let content = template;

    for (const [key, value] of Object.entries(context)) {
      const regex = new RegExp(`\\{\\{${key}\\}\\}`, "g");
      content = content.replace(regex, value);
    }

    return content;
  }

  async copyTemplate(
    templatePath: string,
    destPath: string,
    context: TemplateContext,
  ): Promise<void> {
    const content = await this.render(templatePath, context);
    await ensureFile(destPath);
    await writeFile(destPath, new TextEncoder().encode(content));
  }

  async copyDirectory(
    templateDir: string,
    destDir: string,
    context: TemplateContext,
  ): Promise<void> {
    // Basic implementation - can be expanded for complex directories
    await ensureDir(destDir);
  }
}

export async function generateFromTemplate(
  templateContent: string,
  context: TemplateContext,
  outputPath: string,
): Promise<void> {
  const engine = new TemplateEngine("");
  const content = await engine.renderString(templateContent, context);
  await ensureFile(outputPath);
  await writeFile(outputPath, new TextEncoder().encode(content));
}

export const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1);

export const camelCase = (str: string): string =>
  str.replace(/[-_]+(.)?/g, (_, c) => c ? c.toUpperCase() : "");

export const kebabCase = (str: string): string =>
  str.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();

export const snakeCase = (str: string): string =>
  str.replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase();
