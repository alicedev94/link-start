export const entityTemplate = `import { BaseEntity } from "./base.ts";

export class {{EntityName}} extends BaseEntity {
  constructor(
    id?: string,
    {{#fields}}
    public {{name}}: {{type}},
    {{/fields}}
  ) {
    super(id);
  }

  validate(): boolean {
    {{#validations}}
    if (!this.{{field}}) {
      return false;
    }
    {{/validations}}
    return true;
  }
}
`;
