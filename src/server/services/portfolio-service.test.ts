import { describe, expect, it } from 'vitest';
import { getPortfolioSnapshot, listProjects, listRepositories } from './portfolio-service';

describe('portfolio service', () => {
  it('entrega um catálogo consistente para o frontend', () => {
    const snapshot = getPortfolioSnapshot();

    expect(snapshot.commercialProjects).toHaveLength(7);
    expect(snapshot.featuredProjects).toHaveLength(3);
    expect(snapshot.categories).toEqual(['Clínica & Saúde', 'Estética & Beleza', 'Gastronomia']);
    expect(snapshot.languages).toContain('C#');
  });

  it('aplica filtros de projeto no domínio', () => {
    const projects = listProjects({ category: 'Gastronomia', featured: true });

    expect(projects).toHaveLength(1);
    expect(projects[0]?.id).toBe('bistro-dus-mineiros');
  });

  it('aplica filtros de repositório no domínio', () => {
    const repositories = listRepositories({ language: 'Python', group: 'B' });

    expect(repositories).toHaveLength(1);
    expect(repositories[0]?.id).toBe('corporate-hub');
  });
});
