/**
 * Domain Layer: Repositories & Academic Foundations Data
 * 
 * Contratos de dados, repositórios de código aberto e funções seletoras
 * para projetos acadêmicos (UNIP) e fundamentos em Engenharia de Software.
 */

export interface Repository {
  id: string;
  name: string;
  language: 'C' | 'C#' | 'Java' | 'Python' | string;
  group: 'A' | 'B'; // A = Multidisciplinar/Equipe, B = Fundamentos
  description: string;
  academicContext?: string;
  url: string;
  isPrivate?: boolean;
  tags: string[];
  stars?: number;
}

export const featuredRepositories: Repository[] = [
  {
    id: 'pim-project',
    name: 'PIM-Project',
    language: 'C',
    group: 'A',
    description: 'Sistema completo de Hortifruti em linguagem C com controle de Vendas, Estoque, Cadastro de Produtos, Atualização e Fluxo de Caixa.',
    academicContext: 'Projeto Integrado Multidisciplinar (PIM) — UNIP',
    url: 'https://github.com/kayo-benjamin/PIM-Project',
    tags: ['C', 'Estrutura de Dados', 'PIM UNIP', 'Manipulação de Arquivos', 'CLI']
  },
  {
    id: 'trusthelp-mobile',
    name: 'TrustHelp_Mobile',
    language: 'Java',
    group: 'A',
    description: 'Interface gráfica mobile nativa em Java para o sistema de chamados e suporte TrustHelp.',
    academicContext: 'Projeto Integrado Multidisciplinar (PIM) — UNIP',
    url: 'https://github.com/kayo-benjamin/TrustHelp_Mobile',
    tags: ['Java', 'Android/Swing', 'PIM UNIP', 'UI/UX Mobile']
  },
  {
    id: 'trusthelp-service',
    name: 'TrustHelp (Service Layer)',
    language: 'Java',
    group: 'A',
    description: 'Camada de serviços backend do sistema de chamados de suporte técnico TrustHelp.',
    academicContext: 'Projeto em Equipe (Colaborativo)',
    url: 'https://github.com/zoobatop/TrustHelp',
    tags: ['Java', 'Services', 'Regras de Negócio', 'Git Colaborativo']
  },
  {
    id: 'ticket-processor',
    name: 'ticket_processor',
    language: 'C#',
    group: 'A',
    description: 'API em C# para processamento de chamados e integração com Inteligência Artificial no sistema de atendimento.',
    academicContext: 'Integração de IA & Backend',
    url: 'https://github.com/zoobatop/ticket_processor',
    tags: ['C#', 'REST API', 'Integração IA', 'Backend']
  },
  {
    id: 'suporte-ti',
    name: 'Suporte_TI',
    language: 'C#',
    group: 'A',
    description: 'Interface Windows Forms / C# para cadastro, classificação e acompanhamento de chamados de suporte técnico.',
    academicContext: 'Sistemas Orientados a Objetos',
    url: 'https://github.com/YoungKayH/Suporte_TI',
    tags: ['C#', '.NET', 'Windows Forms', 'POO']
  }
];

export const fundamentalRepositories: Repository[] = [
  {
    id: 'fluxo-systems',
    name: 'fluxo-systems',
    language: 'C#',
    group: 'B',
    description: 'Sistema de controle de estoque com arquitetura em camadas e persistência em banco de dados.',
    academicContext: 'Prof. Antonio A. Lopes — UNIP',
    url: 'https://github.com/kayo-benjamin/fluxo-systems',
    tags: ['C#', '.NET', 'CRUD', 'SQL']
  },
  {
    id: 'sistema-bancario',
    name: 'sistema-bancario',
    language: 'C#',
    group: 'B',
    description: 'Simulação de sistema bancário (KayoBank) com operações de saque, depósito, extrato e validação de conta.',
    academicContext: 'Orientação a Objetos em C#',
    url: 'https://github.com/kayo-benjamin/sistema-bancario',
    tags: ['C#', 'POO', 'Lógica Bancária']
  },
  {
    id: 'sistema-estoque',
    name: 'Sistema-Estoque',
    language: 'C#',
    group: 'B',
    description: 'Aplicação C# para cadastro de produtos, categorias e movimentação de inventário.',
    academicContext: 'Prof. Alex Lopes — UNIP',
    url: 'https://github.com/kayo-benjamin/Sistema-Estoque',
    tags: ['C#', 'CRUD', 'Inventário']
  },
  {
    id: 'painel-rotina-estudos',
    name: 'PainelRotinaEstudos',
    language: 'C#',
    group: 'B',
    description: 'Painel de gerenciamento de estudos com CRUD de atividades, prazos e acompanhamento de rotina.',
    academicContext: 'Projeto Pessoal / Acadêmico',
    url: 'https://github.com/kayo-benjamin/PainelRotinaEstudos',
    tags: ['C#', '.NET', 'CRUD']
  },
  {
    id: 'corporate-hub',
    name: 'corporate-hub',
    language: 'Python',
    group: 'B',
    description: 'Sistema de gerenciamento de empresas em Python com cadastro, filtro, status (ativo/inativo) e persistência em JSON.',
    academicContext: 'Estruturas de Dados & Arquivos JSON',
    url: 'https://github.com/kayo-benjamin/corporate-hub',
    tags: ['Python', 'JSON', 'Manipulação de Dados']
  },
  {
    id: 'java-skills',
    name: 'Java-Skills',
    language: 'Java',
    group: 'B',
    description: 'Coleção de aplicações, algoritmos e estruturas de dados desenvolvidos em Java.',
    academicContext: 'Fundamentos em Java',
    url: 'https://github.com/kayo-benjamin/Java-Skills',
    tags: ['Java', 'Algoritmos', 'POO']
  },
  {
    id: 'c-projects',
    name: 'C-Projects',
    language: 'C',
    group: 'B',
    description: 'Exercícios práticos de lógica de programação, ponteiros, vetores e manipulação de memória em C.',
    academicContext: 'Lógica & Linguagem C',
    url: 'https://github.com/kayo-benjamin/C-Projects',
    tags: ['C', 'Ponteiros', 'Memória']
  },
  {
    id: 'crud-generic',
    name: 'CRUD',
    language: 'C#',
    group: 'B',
    description: 'Modelo genérico de operações CRUD (Create, Read, Update, Delete) em C#.',
    academicContext: 'Padrões de Projeto Data Access',
    url: 'https://github.com/kayo-benjamin/CRUD',
    tags: ['C#', 'CRUD', 'DAO']
  }
];

export const allAcademicRepositories = [
  ...featuredRepositories,
  ...fundamentalRepositories
];

// ==========================================
// Business Selectors & Repository Helpers
// ==========================================

export const filterReposByLanguage = (
  repos: Repository[],
  selectedLang: string
): Repository[] => {
  if (!selectedLang || selectedLang === 'Todos') return repos;
  return repos.filter(
    (r) => r.language.toLowerCase() === selectedLang.toLowerCase()
  );
};

export const getAvailableLanguages = (): string[] => {
  const languages = Array.from(
    new Set(allAcademicRepositories.map((r) => r.language))
  );
  return ['Todos', ...languages];
};

export const contactInfo = {
  name: 'Kayo Vinícius Amaro Benjamin',
  role: 'Desenvolvedor Web & Engenharia de Software',
  location: 'Ribeirão Preto — SP',
  education: 'Graduado em ADS (UNIP) · Técnico em Informática',
  formation: 'Formado em Análise e Desenvolvimento de Sistemas (UNIP) e Técnico em Informática Profissionalizante',
  whatsapp: '(16) 99600-4240',
  whatsappRaw: '5516996004240',
  email: 'kayo.vinicius034@gmail.com',
  github: 'https://github.com/kayo-benjamin',
  linkedin: 'https://www.linkedin.com/in/kayo-benjamin-85467522b/'
};
