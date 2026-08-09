import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';
import { contactController } from '../controllers/contact-controller.js';
import { healthController, portfolioController, projectsController, repositoriesController } from '../controllers/portfolio-controller.js';
import type { ApiHandler, ApiRequest } from '../http/types.js';

const handlers: Record<string, ApiHandler> = {
  '/api/portfolio': portfolioController,
  '/api/projects': projectsController,
  '/api/repositories': repositoriesController,
  '/api/health': healthController,
  '/api/contact': contactController,
};

const readBody = async (request: IncomingMessage): Promise<unknown> => {
  if (request.method === 'GET' || request.method === 'HEAD') return undefined;

  const chunks: Uint8Array[] = [];
  for await (const chunk of request) chunks.push(chunk as Uint8Array);
  const raw = Buffer.concat(chunks).toString('utf8');

  if (!raw) return undefined;
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
};

const sendResult = (response: ServerResponse, result: Awaited<ReturnType<ApiHandler>>) => {
  response.writeHead(result.status, {
    'Content-Type': 'application/json; charset=utf-8',
    ...result.headers,
  });
  response.end(JSON.stringify(result.body));
};

export const localApi = (): Plugin => ({
  name: 'portfolio-local-api',
  configureServer(server) {
    server.middlewares.use(async (request, response, next) => {
      const pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
      const handler = handlers[pathname];
      if (!handler) return next();

      const apiRequest: ApiRequest = {
        method: request.method,
        url: request.url,
        headers: request.headers,
        body: await readBody(request),
      };

      sendResult(response, await handler(apiRequest));
    });
  },
});
