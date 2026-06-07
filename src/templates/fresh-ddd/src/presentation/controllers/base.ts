export interface ControllerResponse {
  status: number;
  body: unknown;
  headers?: Record<string, string>;
}

export interface Request {
  params: Record<string, string>;
  query: Record<string, string>;
  body: unknown;
  headers: Record<string, string>;
}

export abstract class BaseController {
  protected success<T>(data: T, status = 200): ControllerResponse {
    return {
      status,
      body: { success: true, data },
    };
  }

  protected error(message: string, status = 400): ControllerResponse {
    return {
      status,
      body: { success: false, error: message },
    };
  }

  protected notFound(message = "Resource not found"): ControllerResponse {
    return this.error(message, 404);
  }

  protected created<T>(data: T): ControllerResponse {
    return this.success(data, 201);
  }

  protected noContent(): ControllerResponse {
    return { status: 204, body: null };
  }

  protected parseRequest(req: Request): unknown {
    return req.body;
  }
}
