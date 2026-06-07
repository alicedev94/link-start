export interface Service {
  name: string;
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}

export abstract class BaseService implements Service {
  public abstract readonly name: string;
  protected initialized = false;

  async initialize(): Promise<void> {
    if (!this.initialized) {
      await this.onInitialize();
      this.initialized = true;
    }
  }

  async shutdown(): Promise<void> {
    if (this.initialized) {
      await this.onShutdown();
      this.initialized = false;
    }
  }

  protected abstract onInitialize(): Promise<void>;
  protected abstract onShutdown(): Promise<void>;

  get isInitialized(): boolean {
    return this.initialized;
  }
}
