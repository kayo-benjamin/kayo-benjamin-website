import {
  commercialProjects,
  getAvailableCategories,
  getFeaturedProjects,
  getCategoryCounts,
} from '../../data/commercialProjects.js';
import {
  contactInfo,
  featuredRepositories,
  fundamentalRepositories,
  getAvailableLanguages,
} from '../../data/repositories.js';
import type { CommercialProject, PortfolioSnapshot, Repository } from '../../shared/portfolio.js';

export interface ProjectFilter {
  category?: string;
  featured?: boolean;
}

export interface RepositoryFilter {
  language?: string;
  group?: 'A' | 'B';
}

export const listProjects = ({ category, featured }: ProjectFilter = {}): CommercialProject[] =>
  commercialProjects.filter((project) => {
    const matchesCategory = !category || category === 'Todos' || project.category === category;
    const matchesFeatured = featured === undefined || Boolean(project.featured) === featured;
    return matchesCategory && matchesFeatured;
  });

export const listRepositories = ({ language, group }: RepositoryFilter = {}): Repository[] =>
  [...featuredRepositories, ...fundamentalRepositories].filter((repository) => {
    const matchesLanguage = !language || language === 'Todos' || repository.language.toLowerCase() === language.toLowerCase();
    const matchesGroup = !group || repository.group === group;
    return matchesLanguage && matchesGroup;
  });

export const getPortfolioSnapshot = (): PortfolioSnapshot => ({
  profile: contactInfo,
  commercialProjects,
  featuredProjects: getFeaturedProjects(commercialProjects),
  featuredRepositories,
  fundamentalRepositories,
  categories: getAvailableCategories(commercialProjects),
  languages: getAvailableLanguages(),
});

export const getCatalogStats = () => ({
  projectCount: commercialProjects.length,
  repositoryCount: featuredRepositories.length + fundamentalRepositories.length,
  categoryCounts: getCategoryCounts(commercialProjects),
});
