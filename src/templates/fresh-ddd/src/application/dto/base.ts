export interface DTO {
  toJSON(): Record<string, unknown>;
}

export abstract class BaseDTO implements DTO {
  abstract toJSON(): Record<string, unknown>;

  protected sanitize(obj: Record<string, unknown>): Record<string, unknown> {
    const sanitized: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj)) {
      if (value !== undefined && value !== null) {
        sanitized[key] = value;
      }
    }
    return sanitized;
  }
}
