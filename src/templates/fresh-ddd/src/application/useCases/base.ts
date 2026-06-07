export interface UseCase<I, O> {
  execute(input: I): Promise<O>;
}

export abstract class BaseUseCase<I, O> implements UseCase<I, O> {
  abstract execute(input: I): Promise<O>;

  protected validateInput(input: I): boolean {
    return input !== null && input !== undefined;
  }
}
