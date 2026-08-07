import React, { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, Filter, Sparkles, Layers, ArrowUpRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  commercialProjects,
  getAvailableCategories,
  filterProjectsByCategory,
  getCategoryCounts
} from '../data/commercialProjects';
import { contactInfo } from '../data/repositories';
import { ProjectCard } from './ProjectCard';

interface ProjectsPageProps {
  onNavigateHome: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigateHome }) => {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = 'Todos os Projetos Comerciais — Kayo Benjamin';
    return () => {
      document.title = 'Kayo Benjamin — Desenvolvedor Web & Engenharia de Software';
    };
  }, []);

  const categories = useMemo(() => ['Todos', ...getAvailableCategories()], []);
  const categoryCounts = useMemo(() => getCategoryCounts(commercialProjects), []);

  const filteredProjects = useMemo(
    () => filterProjectsByCategory(activeCategory, commercialProjects),
    [activeCategory]
  );

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans flex flex-col justify-between">
      {/* Dedicated Projects Top Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-zinc-200 py-3.5 px-4 sm:px-6 shadow-2xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-bold text-xs transition-colors cursor-pointer"
            aria-label="Voltar para a página inicial"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Início</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-semibold text-zinc-700">
              {commercialProjects.length} Projetos em Produção
            </span>
          </div>

          <a
            href={`https://wa.me/${contactInfo.whatsappRaw}?text=Ol%C3%A1%20Kayo%2C%20vi%20todos%20os%20seus%20projetos%20e%20gostaria%20de%20um%20or%C3%A7amento.`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-2xs cursor-pointer"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 fill-emerald-400" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      </header>

      {/* Main Page Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 w-full flex-1 space-y-10 sm:space-y-12">
        {/* Page Hero Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-mono font-semibold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 text-zinc-900" />
            <span>Catálogo Completo de Projetos</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 tracking-tight leading-tight">
            Todos os Projetos <span className="underline decoration-zinc-300 underline-offset-4">Comerciais</span>
          </h1>

          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Aplicações web, páginas de alta conversão, portais gastronômicos e plataformas clínicas entregues para empresas reais.
          </p>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <div className="hidden sm:flex items-center gap-1 text-xs text-zinc-400 font-mono mr-1">
              <Filter className="w-3.5 h-3.5" />
            </div>

            {categories.map((category) => {
              const count = categoryCounts[category] ?? 0;
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-zinc-950 text-white shadow-2xs scale-105'
                      : 'bg-white border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? 'bg-zinc-800 text-zinc-200'
                        : 'bg-zinc-100 text-zinc-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full Grid with Filtered Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Bottom CTA Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-zinc-200 shadow-2xs text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Precisa de uma solução sob medida?</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-zinc-950">
            Vamos construir o próximo projeto de sucesso para sua empresa.
          </h3>

          <p className="text-xs sm:text-sm text-zinc-600">
            Entrega ágil, design refinado, carregamento ultra-rápido e hospedagem segura com SSL.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`https://wa.me/${contactInfo.whatsappRaw}?text=Ol%C3%A1%20Kayo%2C%20gostaria%20de%20um%20or%C3%A7amento%20para%20o%20meu%20neg%C3%B3cio.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-2xs hover:scale-[1.01]"
            >
              <WhatsAppIcon className="w-4 h-4 fill-emerald-400" />
              <span>Solicitar Orçamento no WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onNavigateHome}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Voltar ao Portfólio Principal</span>
            </button>
          </div>
        </div>
      </main>

      {/* Page Footer */}
      <footer className="bg-white border-t border-zinc-200 py-6 text-center text-xs text-zinc-500">
        <p>© {new Date().getFullYear()} {contactInfo.name} · {contactInfo.role}</p>
      </footer>
    </div>
  );
};
