export const serviceTemplate = `import { {{EntityName}} } from "../../domain/entities/{{camelCaseEntityName}}.ts";
import { {{EntityName}}Repository } from "../../infrastructure/repositories/{{camelCaseEntityName}}Repository.ts";

export class {{ServiceName}}Service {
  constructor(private repository: {{EntityName}}Repository) {}

  async findAll(): Promise<{{EntityName}}[]> {
    return this.repository.findAll();
  }

  async findById(id: string): Promise<{{EntityName}} | null> {
    return this.repository.findById(id);
  }

  async create(data: Partial<{{EntityName}}>): Promise<{{EntityName}}> {
    const entity = new {{EntityName}}(
      crypto.randomUUID(),
      ...Object.values(data)
    );
    return this.repository.save(entity);
  }

  async update(id: string, data: Partial<{{EntityName}}>): Promise<{{EntityName}}> {
    const existing = await this.repository.findById(id);
    if (!existing) {
      throw new Error("{{EntityName}} not found");
    }
    return this.repository.save({ ...existing, ...data });
  }

  async delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}
`;
