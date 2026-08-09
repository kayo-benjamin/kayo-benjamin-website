export type CommercialCategory = 'Clínica & Saúde' | 'Estética & Beleza' | 'Gastronomia';
export type ProjectLiveStatus = 'Ao Vivo' | 'Em Produção' | 'Homologação';

export interface CommercialProject {
  id: string;
  title: string;
  subtitle: string;
  category: CommercialCategory;
  description: string;
  impact: string;
  stack: string[];
  url: string;
  liveStatus: ProjectLiveStatus;
  featured?: boolean;
  highlights: string[];
}

export interface Repository {
  id: string;
  name: string;
  language: 'C' | 'C#' | 'Java' | 'Python' | string;
  group: 'A' | 'B';
  description: string;
  academicContext?: string;
  url: string;
  tags: string[];
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  education: string;
  formation: string;
  whatsapp: string;
  whatsappRaw: string;
  email: string;
  github: string;
  linkedin: string;
}

export interface PortfolioSnapshot {
  profile: Profile;
  commercialProjects: CommercialProject[];
  featuredProjects: CommercialProject[];
  featuredRepositories: Repository[];
  fundamentalRepositories: Repository[];
  categories: CommercialCategory[];
  languages: string[];
}

export interface ContactSubmission {
  name: string;
  email: string;
  phone?: string;
  message: string;
  consent: true;
  website?: string;
}

export interface ApiError {
  error: {
    code: string;
    message: string;
    fields?: Record<string, string[]>;
  };
}
