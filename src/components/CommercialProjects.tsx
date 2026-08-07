import React, { useState, useMemo } from 'react';
import { Sparkles, Filter, ChevronDown, ChevronUp, Star, Layers, ArrowRight } from 'lucide-react';
import {
  commercialProjects,
  getFeaturedProjects,
  getAvailableCategories,
  filterProjectsByCategory,
  getCategoryCounts
} from '../data/commercialProjects';
import { ProjectCard } from './ProjectCard';

export const CommercialProjects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [showAllProjects, setShowAllProjects] = useState<boolean>(false);

  // Top destaques de maior visibilidade (primeira parte)
  const featuredList = useMemo(() => getFeaturedProjects(), []);

  // Categorias e contagens para o catálogo completo
  const categories = useMemo(() => ['Todos', ...getAvailableCategories()], []);
  const categoryCounts = useMemo(() => getCategoryCounts(commercialProjects), []);

  const filteredProjects = useMemo(
    () => filterProjectsByCategory(activeCategory, commercialProjects),
    [activeCategory]
  );

  const handleToggleViewAll = () => {
    const nextState = !showAllProjects;
    setShowAllProjects(nextState);
    if (nextState) {
      setTimeout(() => {
        const fullSection = document.getElementById('catalogo-completo');
        if (fullSection) {
          fullSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  return (
    <section id="projetos" className="py-14 sm:py-20 relative bg-zinc-50/70 border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* PRIMEIRA PARTE: DESTAQUES DE ALTO IMPACTO */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-mono font-semibold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 text-zinc-900 fill-zinc-900" />
            <span>Destaques em Produção</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Projetos Comerciais em <span className="underline decoration-zinc-300 underline-offset-4">Destaque</span>
          </h2>

          <p className="text-zinc-600 text-xs sm:text-sm md:text-base leading-relaxed">
            Entregas reais com foco em conversão e autoridade para pequenos e médios negócios em Ribeirão Preto.
          </p>
        </div>

        {/* Grid dos Principais Destaques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {featuredList.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* CTA INTERATIVO: VER TODOS OS PROJETOS */}
        <div className="my-10 sm:my-12 p-6 sm:p-8 rounded-2xl bg-white border border-zinc-200 shadow-2xs text-center max-w-3xl mx-auto">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono">
              <Layers className="w-3.5 h-3.5 text-zinc-600" />
              <span>{commercialProjects.length} Projetos Comerciais no Portfólio</span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-zinc-950">
              Deseja explorar todos os projetos e nichos?
            </h3>

            <p className="text-xs sm:text-sm text-zinc-600 max-w-xl mx-auto">
              Veja também os sites de podologia clínica, estética dental personalizada e rituais corporais.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleViewAll}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-sm hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
              >
                <span>{showAllProjects ? 'Ocultar Catálogo Completo' : 'Ver Todos os Projetos Comerciais'}</span>
                {showAllProjects ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {!showAllProjects && (
                <a
                  href="#catalogo-completo"
                  onClick={() => setShowAllProjects(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 px-5 py-3 rounded-xl font-semibold text-xs sm:text-sm border border-zinc-200 transition-colors"
                >
                  <span>Explorar acervo</span>
                  <ArrowRight className="w-4 h-4 text-zinc-600" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* SEGUNDA PARTE: CATÁLOGO COMPLETO DE TODOS OS PROJETOS COM FILTROS */}
        {showAllProjects && (
          <div
            id="catalogo-completo"
            className="pt-6 border-t border-zinc-200 space-y-8 animate-in fade-in duration-200"
          >
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-950">
                Todos os Projetos por Categoria
              </h3>

              {/* Filtros de Categoria */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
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
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-zinc-950 text-white shadow-2xs'
                          : 'bg-white border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                      }`}
                    >
                      <span>{category}</span>
                      <span
                        className={`text-[10px] font-mono px-1 rounded-full ${
                          isActive
                            ? 'bg-zinc-800 text-zinc-200'
                            : 'bg-zinc-100 text-zinc-500'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grid com Todos os Projetos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}

        {/* Bottom Guarantee */}
        <div className="mt-10 p-4 rounded-xl bg-white border border-zinc-200 text-center max-w-xl mx-auto flex items-center justify-center gap-2 text-xs text-zinc-500">
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>100% hospedados com SSL, domínio próprio e performance otimizada.</span>
        </div>
      </div>
    </section>
  );
};
