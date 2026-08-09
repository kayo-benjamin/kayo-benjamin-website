import type { ApiHandler, ApiRequest } from '../../src/server/http/types.js';

interface VercelResponse {
  status: (code: number) => VercelResponse;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
}

interface VercelRequest extends ApiRequest {
  headers: Record<string, string | string[] | undefined>;
}

export const adapt = async (handler: ApiHandler, request: VercelRequest, response: VercelResponse) => {
  const result = await handler(request);

  Object.entries(result.headers ?? {}).forEach(([name, value]) => response.setHeader(name, value));
  response.status(result.status).json(result.body);
};
