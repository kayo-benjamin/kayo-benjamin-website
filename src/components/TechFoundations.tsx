import React, { useMemo, useState } from 'react';
import { Code2, GitBranch, Terminal } from 'lucide-react';
import type { Repository } from '../shared/portfolio';
import { RepoCard } from './RepoCard';

interface TechFoundationsProps {
  featuredRepositories: Repository[];
  fundamentalRepositories: Repository[];
  languages: string[];
}

export const TechFoundations: React.FC<TechFoundationsProps> = ({ featuredRepositories, fundamentalRepositories, languages }) => {
  const [selectedLang, setSelectedLang] = useState('Todos');
  const filteredFeatured = useMemo(() => selectedLang === 'Todos'
    ? featuredRepositories
    : featuredRepositories.filter((repository) => repository.language.toLowerCase() === selectedLang.toLowerCase()), [featuredRepositories, selectedLang]);
  const filteredFundamentals = useMemo(() => selectedLang === 'Todos'
    ? fundamentalRepositories
    : fundamentalRepositories.filter((repository) => repository.language.toLowerCase() === selectedLang.toLowerCase()), [fundamentalRepositories, selectedLang]);

  return (
    <section id="fundamentos" className="scroll-mt-24 py-14 sm:py-20 relative bg-zinc-50/70 border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12 sm:space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-mono font-semibold uppercase tracking-wider">
            <Terminal className="w-3.5 h-3.5" />
            <span>Fundamentos & Código Aberto</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight">Repositórios de <span className="underline decoration-zinc-300 underline-offset-4">Fundamentos</span></h2>
          <p className="text-zinc-600 text-xs sm:text-sm md:text-base leading-relaxed">Estrutura de Dados, POO, Arquitetura em Camadas e Algoritmos desenvolvidos em Análise e Desenvolvimento de Sistemas (UNIP).</p>
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2" aria-label="Filtrar repositórios por linguagem">
            {languages.map((language) => (
              <button key={language} type="button" onClick={() => setSelectedLang(language)} aria-pressed={selectedLang === language} className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${selectedLang === language ? 'bg-zinc-950 text-white shadow-2xs' : 'bg-white border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'}`}>
                {language}
              </button>
            ))}
          </div>
        </div>

        {filteredFeatured.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-zinc-200">
              <GitBranch className="w-4 h-4 text-zinc-900" />
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Grupo A — Projetos Multidisciplinares & Equipe</h3>
              <span className="text-xs font-mono text-zinc-400">({filteredFeatured.length})</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredFeatured.map((repository) => <RepoCard key={repository.id} repo={repository} />)}
            </div>
          </div>
        )}

        {filteredFundamentals.length > 0 && (
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-2 pb-2 border-b border-zinc-200">
              <Code2 className="w-4 h-4 text-zinc-900" />
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Grupo B — Fundamentos, CRUDs & Algoritmos</h3>
              <span className="text-xs font-mono text-zinc-400">({filteredFundamentals.length})</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredFundamentals.map((repository) => <RepoCard key={repository.id} repo={repository} compact />)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
