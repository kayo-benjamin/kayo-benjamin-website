import React, { useMemo } from 'react';
import { Sparkles, Star, Layers, ArrowRight } from 'lucide-react';
import {
  commercialProjects,
  getFeaturedProjects
} from '../data/commercialProjects';
import { ProjectCard } from './ProjectCard';

interface CommercialProjectsProps {
  onOpenProjectsPage: () => void;
}

export const CommercialProjects: React.FC<CommercialProjectsProps> = ({ onOpenProjectsPage }) => {
  // Top destaques de maior visibilidade (primeira parte)
  const featuredList = useMemo(() => getFeaturedProjects(), []);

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

        {/* CTA PRINCIPAL: BOTÃO PRETO PARA ABRIR A PÁGINA DEDICADA DE TODOS OS PROJETOS */}
        <div className="mt-10 sm:mt-12 p-6 sm:p-8 rounded-2xl bg-white border border-zinc-200 shadow-2xs text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono">
            <Layers className="w-3.5 h-3.5 text-zinc-600" />
            <span>{commercialProjects.length} Projetos Comerciais no Portfólio</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-zinc-950">
            Deseja ver todos os projetos comerciais em outra página?
          </h3>

          <p className="text-xs sm:text-sm text-zinc-600 max-w-xl mx-auto">
            Acesse o catálogo completo com todos os sites para clínicas odontológicas, dermatologia, podologia clínica, estética e restaurantes.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenProjectsPage}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-zinc-950 hover:bg-zinc-800 text-white px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-md hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
            >
              <span>Ver Todos os Projetos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Guarantee */}
        <div className="mt-8 p-4 rounded-xl bg-white border border-zinc-200 text-center max-w-xl mx-auto flex items-center justify-center gap-2 text-xs text-zinc-500">
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>100% hospedados com SSL, domínio próprio e performance otimizada.</span>
        </div>
      </div>
    </section>
  );
};
