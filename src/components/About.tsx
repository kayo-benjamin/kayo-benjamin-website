import React from 'react';
import { BookOpen, Terminal, CheckCircle2 } from 'lucide-react';
import { contactInfo } from '../data/repositories';

export const About: React.FC = () => {
  const techStack = [
    { name: 'React 19 / Next.js', category: 'Frontend', level: 'Avançado' },
    { name: 'TypeScript / JS', category: 'Fullstack', level: 'Avançado' },
    { name: 'Tailwind CSS', category: 'Styling', level: 'Avançado' },
    { name: 'C# / .NET', category: 'Backend', level: 'Intermediário+' },
    { name: 'Java', category: 'Backend', level: 'Intermediário+' },
    { name: 'Python', category: 'Backend/Scripts', level: 'Intermediário+' },
    { name: 'C & Algoritmos', category: 'Fundamentos', level: 'Sólido' },
    { name: 'PostgreSQL / SQL', category: 'Database', level: 'Avançado' },
    { name: 'Git & GitHub', category: 'DevOps', level: 'Avançado' },
    { name: 'Claude & AutoGPT', category: 'IA & Produtividade', level: 'Avançado' },
  ];

  return (
    <section id="sobre" className="py-14 sm:py-20 relative bg-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-mono font-semibold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Sobre o Desenvolvedor</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight leading-tight">
              Visão Prática de Negócios ancorada em{' '}
              <span className="underline decoration-zinc-300 underline-offset-4">Engenharia de Software</span>.
            </h2>

            <div className="space-y-3.5 text-zinc-600 text-xs sm:text-sm md:text-base leading-relaxed font-normal">
              <p>
                Sou <strong className="text-zinc-950 font-semibold">{contactInfo.name}</strong>, desenvolvedor baseado em <span className="text-zinc-950 font-semibold">{contactInfo.location}</span>, graduado em <strong className="text-zinc-950 font-semibold">Análise e Desenvolvimento de Sistemas (UNIP)</strong> e formado em <strong className="text-zinc-950 font-semibold">Técnico em Informática Profissionalizante</strong>.
              </p>
              <p>
                Minha atuação combina dois pilares fundamentais: a <strong className="text-zinc-950">agilidade de entrega comercial</strong> para pequenas e médias empresas (clínicas odontológicas, dermatologia, podologia e restaurantes) com o <strong className="text-zinc-950">rigor técnico</strong> construído em linguagens consolidadas.
              </p>
              <p>
                Utilizo fluxos modernos de produtividade com IA (<strong className="text-zinc-950">Claude, AutoGPT e Codex</strong>) em conjunto com arquitetura robusta no backend em <span className="text-zinc-950 font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200">C</span>, <span className="text-zinc-950 font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200">C#</span>, <span className="text-zinc-950 font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200">Java</span> e <span className="text-zinc-950 font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200">Python</span> e modelagem relacional em SQL.
              </p>
            </div>

            {/* Core Values Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Soluções prontas para gerar receita</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Modelagem relacional de banco segura</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Acessibilidade WCAG 2.1 AA & SEO</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Conformidade com a LGPD</span>
              </div>
            </div>
          </div>

          {/* Tech Stack Grid Column */}
          <div className="lg:col-span-5">
            <div className="p-5 sm:p-6 rounded-3xl bg-zinc-50 border border-zinc-200/90 shadow-2xs relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-zinc-200">
                <div className="flex items-center gap-2 text-zinc-950 font-bold text-sm sm:text-base">
                  <Terminal className="w-4 h-4 text-zinc-900" />
                  <span>Stack & Tecnologias</span>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">Principais Tecnologias</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {techStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="p-2.5 rounded-xl bg-white border border-zinc-200 hover:border-zinc-400 transition-colors shadow-2xs group"
                  >
                    <div className="text-xs font-bold text-zinc-950 group-hover:text-zinc-800 transition-colors truncate">
                      {tech.name}
                    </div>
                    <div className="flex items-center justify-between mt-0.5 text-[10px] text-zinc-500">
                      <span>{tech.category}</span>
                      <span className="font-mono text-zinc-700 font-semibold">{tech.level}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-200 text-center">
                <p className="text-[11px] text-zinc-500">
                  Formação em ADS (UNIP) e Técnico em Informática Profissionalizante.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
