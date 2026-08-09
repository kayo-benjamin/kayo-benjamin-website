import { getQuery, json, methodNotAllowed, type ApiHandler } from '../http/types.js';
import { getCatalogStats, getPortfolioSnapshot, listProjects, listRepositories } from '../services/portfolio-service.js';

export const portfolioController: ApiHandler = async (request) =>
  request.method === 'GET'
    ? json(200, getPortfolioSnapshot(), { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600' })
    : methodNotAllowed(['GET']);

export const projectsController: ApiHandler = async (request) => {
  if (request.method !== 'GET') return methodNotAllowed(['GET']);

  const featuredValue = getQuery(request, 'featured');
  const featured = featuredValue === undefined ? undefined : featuredValue === 'true';
  return json(200, { projects: listProjects({ category: getQuery(request, 'category'), featured }) }, {
    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
  });
};

export const repositoriesController: ApiHandler = async (request) => {
  if (request.method !== 'GET') return methodNotAllowed(['GET']);

  const group = getQuery(request, 'group');
  return json(200, {
    repositories: listRepositories({
      language: getQuery(request, 'language'),
      ...(group === 'A' || group === 'B' ? { group } : {}),
    }),
  }, { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600' });
};

export const healthController: ApiHandler = async (request) =>
  request.method === 'GET'
    ? json(200, {
      status: 'ok',
      service: 'kayo-benjamin-api',
      timestamp: new Date().toISOString(),
      contactDeliveryConfigured: Boolean(process.env.CONTACT_WEBHOOK_URL),
      ...getCatalogStats(),
    })
    : methodNotAllowed(['GET']);
