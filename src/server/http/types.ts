export interface ApiRequest {
  method?: string;
  url?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

export interface ApiResult {
  status: number;
  body: unknown;
  headers?: Record<string, string>;
}

export type ApiHandler = (request: ApiRequest) => Promise<ApiResult>;

export const json = (status: number, body: unknown, headers?: Record<string, string>): ApiResult => ({
  status,
  body,
  headers: {
    'Cache-Control': 'no-store',
    ...headers,
  },
});

export const getQuery = (request: ApiRequest, key: string): string | undefined => {
  const url = new URL(request.url ?? '/', 'http://localhost');
  return url.searchParams.get(key) ?? undefined;
};

export const methodNotAllowed = (allowed: string[]): ApiResult =>
  json(405, { error: { code: 'METHOD_NOT_ALLOWED', message: 'Método HTTP não permitido.' } }, {
    Allow: allowed.join(', '),
  });

export const errorResult = (status: number, code: string, message: string, fields?: Record<string, string[]>): ApiResult =>
  json(status, { error: { code, message, ...(fields ? { fields } : {}) } });
