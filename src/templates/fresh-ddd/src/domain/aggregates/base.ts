import { BaseEntity } from "../entities/base.ts";

export abstract class AggregateRoot<T> extends BaseEntity {
  protected constructor(protected readonly _id: string) {
    super(_id);
  }

  public get id(): string {
    return this._id;
  }

  public abstract validate(): boolean;
}
