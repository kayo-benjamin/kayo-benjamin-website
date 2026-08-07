import React from 'react';
import { CheckCircle2, Layers, ArrowUpRight } from 'lucide-react';
import type { CommercialProject } from '../data/commercialProjects';

interface ProjectCardProps {
  project: CommercialProject;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <article className="group relative flex flex-col rounded-2xl bg-white border border-zinc-200 overflow-hidden hover:border-zinc-400 hover:shadow-md transition-all duration-200 shadow-2xs">
      {/* Top Banner with Category & Status */}
      <div className="p-4 sm:p-5 pb-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 border-b border-zinc-100 bg-zinc-50/50">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-mono font-medium">
          <Layers className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
          <span>{project.category}</span>
        </span>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>{project.liveStatus}</span>
        </span>
      </div>

      {/* Content Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg sm:text-xl font-bold text-zinc-950 group-hover:text-zinc-800 transition-colors leading-snug wrap-break-word">
            {project.title}
          </h3>
          <p className="text-xs font-semibold text-zinc-500 leading-snug">
            {project.subtitle}
          </p>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed pt-1">
            {project.description}
          </p>
        </div>

        {/* Impact Box */}
        <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200/80 text-xs space-y-0.5">
          <span className="font-bold text-zinc-900 uppercase tracking-wider text-[10px] block">
            Impacto no Negócio
          </span>
          <p className="leading-relaxed text-zinc-700 font-medium text-xs">{project.impact}</p>
        </div>

        {/* Key Highlights */}
        <div className="space-y-1.5 pt-0.5">
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-semibold">
            Destaques Técnicos
          </span>
          <ul className="space-y-1 text-xs text-zinc-600">
            {project.highlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-snug wrap-break-word">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack Badges */}
        <div className="pt-0.5">
          <div className="flex flex-wrap gap-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-[10px] font-mono text-zinc-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-3 border-t border-zinc-100">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 shadow-2xs hover:scale-[1.01] active:scale-95"
          >
            <span>Ver Projeto ao Vivo</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </article>
  );
};
