/**
 * Domain Layer: Commercial Projects Data & Business Selectors
 * 
 * Contratos de dados e seletores de regras de negócio para projetos comerciais
 * entregues em produção para pequenos e médios negócios.
 */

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

export const commercialProjects: CommercialProject[] = [
  {
    id: 'clinica-ioral',
    title: 'Clínica iOral — Odontologia & Implantes',
    subtitle: 'Site institucional de alta conversão para clínica odontológica',
    category: 'Clínica & Saúde',
    description: 'Plataforma web focada em autoridade médica e captação de pacientes para procedimentos de Implantes, Prótese Protocolo e Ortodontia Estética (Dra. Isabela Buzetto).',
    impact: 'Aumento expressivo em pré-agendamentos via WhatsApp e nota 5.0 no Google com mais de 180 avaliações integradas.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Elementor / WP API'],
    url: 'https://clinica-ioral.vercel.app/',
    liveStatus: 'Ao Vivo',
    featured: true,
    highlights: [
      'Funil otimizado para conversão direta no WhatsApp da recepção',
      'Galeria interativa de casos clínicos e depoimentos verificados',
      'Score de performance 95+ no Lighthouse com carregamento instantâneo'
    ]
  },
  {
    id: 'dra-fernanda-simoes',
    title: 'Dra. Fernanda Simões — Dermatologia',
    subtitle: 'Posicionamento digital refinado para dermatologista de alta renda',
    category: 'Estética & Beleza',
    description: 'Landing page editorial e sofisticada desenvolvida para a única médica Embaixadora V-Lift na região de Ribeirão Preto. Foco em estética médica natural, rejuvenescimento e dermatoscopia.',
    impact: 'Posicionou a clínica no segmento premium no Jardim Botânico, elevando a percepção de valor dos tratamentos V-Lift.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Lovable', 'Vite'],
    url: 'https://dra-fernanda-simoes.vercel.app',
    liveStatus: 'Ao Vivo',
    featured: true,
    highlights: [
      'Design editorial minimalista com paleta terrosa e tipografia serifada',
      'Sistema de pré-agendamento inteligente por procedimento',
      'Integração com avaliações do Google e selos de credibilidade (SBD/USP)'
    ]
  },
  {
    id: 'bistro-dus-mineiros',
    title: 'Bistrô Dus Mineiros',
    subtitle: 'Portal gastronômico completo para Restaurante, Padaria e Choperia',
    category: 'Gastronomia',
    description: 'Aplicação web completa para um dos estabelecimentos tradicionais de Ribeirão Preto (20 anos). Apresenta cardápio digital, reservas de mesas, happy hour e destaque para o prato participante do Comida di Buteco 2026.',
    impact: 'Digitalização completa do cardápio e canal direto de reservas, impulsionando o movimento nos finais de semana.',
    stack: ['React', 'TanStack Router', 'Tailwind CSS', 'TypeScript', 'Vite'],
    url: 'https://bistro-dus-mineiros.vercel.app',
    liveStatus: 'Ao Vivo',
    featured: true,
    highlights: [
      'Cardápio interativo dividido por turnos (Manhã, Almoço, Choperia)',
      'Módulo de reservas online integrado com aviso em tempo real',
      'Sessão especial de destaque para o prato "Popeye Du Mineiro"'
    ]
  },
  {
    id: 'podologa-janete',
    title: 'Podóloga Janete — Saúde dos Pés & Home Care',
    subtitle: 'Plataforma de serviços clínicos e atendimento domiciliar',
    category: 'Clínica & Saúde',
    description: 'Website responsivo e acessível para especialista em pé diabético, laserterapia e podologia clínica com modalidade Home Care em Ribeirão Preto e região.',
    impact: 'Facilitou a captação de agendamentos domiciliares para pacientes idosos e com mobilidade reduzida.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Lovable', 'Lucide Icons'],
    url: 'https://podologajanete.com.br',
    liveStatus: 'Ao Vivo',
    featured: false,
    highlights: [
      'Estrutura com diretrizes estritas de acessibilidade e leitura facilitada',
      'Catálogo completo de tratamentos com FAQ interativo',
      'Integração direta com geolocalização e agendamento via WhatsApp'
    ]
  },
  {
    id: 'aod-clinica',
    title: 'AOD Clínica — Odontologia Digital & Lentes',
    subtitle: 'Centro de excelência em Lentes de Contato Dental em 15 dias',
    category: 'Clínica & Saúde',
    description: 'Interface web moderna em tom escuro dourado para clínica especializada em odontologia digital com laboratório cerâmico exclusivo no Jardim Irajá.',
    impact: 'Destaque para o diferencial produtivo da clínica (entregas em 15 dias) e captação de pacientes premium.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Dark Mode Native'],
    url: 'https://aodclinica.vercel.app',
    liveStatus: 'Ao Vivo',
    featured: false,
    highlights: [
      'Estética Dark/Gold focada em público de alto padrão',
      'Apresentação de laboratório próprio e corpo clínico USP',
      'Chamadas para ação direcionadas para consultas estéticas'
    ]
  },
  {
    id: 'espaco-ana-rodrigues',
    title: 'Espaço Ana Rodrigues — Estética & Bem-estar',
    subtitle: 'Experiência digital imersiva para clínica de beleza e rituais corporais',
    category: 'Estética & Beleza',
    description: 'Plataforma web focada em experiência sensorial, apresentando rituais de drenagem linfática, limpeza profunda e rejuvenescimento facial.',
    impact: 'Construção de marca forte e consistente para captação de clientes de estética corporal e facial.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Lovable', 'Framer Motion'],
    url: 'https://espaco-ana-rodrigues.vercel.app',
    liveStatus: 'Ao Vivo',
    featured: false,
    highlights: [
      'Ambiente escuro orgânico com micro-animações de presença',
      'Curadoria visual em galeria de atmosfera do espaço',
      'Agendamento rápido por ritual escolhido'
    ]
  },
  {
    id: 'dra-leticia-montarele',
    title: 'Dra. Letícia Montarele — Odontologia Estética',
    subtitle: 'Lentes cerâmicas e harmonização com tecnologia digital',
    category: 'Clínica & Saúde',
    description: 'Landing page premium para cirurgiã-dentista graduada na USP, especializada em lentes de contato cerâmicas, facetas e planejamento 3D.',
    impact: 'Posicionamento de autoridade no Jardim Botânico com fluxo 100% digital.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Router', 'Vite'],
    url: 'https://dra-leticia-montarele.vercel.app',
    liveStatus: 'Ao Vivo',
    featured: false,
    highlights: [
      'Mapeamento de 5 etapas da jornada de atendimento',
      'Galeria de casos clínicos (antes/depois) em conformidade com o CFO',
      'Design em tons azuis corporativos e tipografia elegante'
    ]
  }
];

// ==========================================
// Business Logic & Domain Selectors
// ==========================================

/**
 * Retorna os projetos em destaque principal (featured: true).
 */
export const getFeaturedProjects = (
  projects: CommercialProject[] = commercialProjects
): CommercialProject[] => {
  return projects.filter((p) => p.featured === true);
};

/**
 * Retorna os outros projetos comerciais (featured: false).
 */
export const getNonFeaturedProjects = (
  projects: CommercialProject[] = commercialProjects
): CommercialProject[] => {
  return projects.filter((p) => !p.featured);
};

/**
 * Retorna as categorias únicas presentes nos projetos cadastrados.
 */
export const getAvailableCategories = (
  projects: CommercialProject[] = commercialProjects
): CommercialCategory[] => {
  const unique = Array.from(new Set(projects.map((p) => p.category)));
  return unique as CommercialCategory[];
};

/**
 * Filtra projetos por categoria ou retorna todos.
 */
export const filterProjectsByCategory = (
  category: string,
  projects: CommercialProject[] = commercialProjects
): CommercialProject[] => {
  if (!category || category === 'Todos') return projects;
  return projects.filter((p) => p.category === category);
};

/**
 * Retorna contagem de projetos por categoria para exibição de badges.
 */
export const getCategoryCounts = (
  projects: CommercialProject[] = commercialProjects
): Record<string, number> => {
  const counts: Record<string, number> = {
    Todos: projects.length
  };
  projects.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  return counts;
};
