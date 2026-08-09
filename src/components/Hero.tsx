import React from 'react';
import { ArrowRight, Mail, ShieldCheck, Cpu, Zap } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import type { Profile } from '../shared/portfolio';

interface HeroProps {
  profile: Profile;
}

export const Hero: React.FC<HeroProps> = ({ profile }) => {
  const GithubIcon = () => (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );

  return (
    <section id="top" className="relative pt-28 sm:pt-36 pb-14 sm:pb-20 flex items-center justify-center overflow-hidden bg-white border-b border-zinc-200">
      {/* Subtle modern geometric grid background */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none" 
        style={{ 
          backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(to right, #000 1px, transparent 1px)`, 
          backgroundSize: '40px 40px' 
        }} 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 w-full text-center">
        {/* Status Badge */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-semibold mb-6 shadow-2xs">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span>{profile.location}</span>
          <span className="text-zinc-300">•</span>
          <span className="text-zinc-900 font-mono">{profile.education}</span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-extrabold text-zinc-950 tracking-tight leading-[1.1] mb-5">
          Sistemas Sob Medida para <span className="underline decoration-zinc-300 underline-offset-8">Negócios Reais</span>
        </h1>

        {/* Direct Subtitle */}
        <p className="text-sm sm:text-lg text-zinc-600 leading-relaxed max-w-2xl mx-auto mb-8 font-normal">
          Desenvolvedor web integrando interfaces de alto desempenho (<strong className="text-zinc-900 font-semibold">React, TypeScript</strong>) com base sólida em Engenharia de Software no backend (<strong className="text-zinc-900 font-semibold">C, C#, Java, Python, SQL</strong>).
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mb-12 max-w-xl mx-auto">
          <a
            href={`https://wa.me/${profile.whatsappRaw}?text=Ol%C3%A1%20Kayo%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20meu%20projeto.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-zinc-950 hover:bg-zinc-800 text-white px-7 py-3.5 rounded-xl font-bold text-sm shadow-md hover:scale-[1.02] active:scale-95 transition-all duration-200"
          >
            <WhatsAppIcon className="w-4.5 h-4.5 fill-emerald-400 shrink-0" />
            <span>Solicitar Projeto no WhatsApp</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>

          <a
            href={`mailto:${profile.email}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-300 px-5 py-3.5 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-200"
          >
            <Mail className="w-4 h-4 text-zinc-600 shrink-0" />
            <span className="truncate">{profile.email}</span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 p-3.5 rounded-xl bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-300 transition-all duration-200 shadow-2xs"
            aria-label="Ver perfil no GitHub"
            title="GitHub"
          >
            <GithubIcon />
            <span className="sm:hidden text-xs font-semibold">GitHub</span>
          </a>
        </div>

        {/* 3 Clean Modern Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-left">
          <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200/90 shadow-2xs">
            <div className="flex items-center gap-2.5 text-zinc-950 font-bold text-xs sm:text-sm mb-1">
              <Zap className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Frontend & Aplicações Web</span>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Desenvolvimento em React e TypeScript com design responsivo, alta velocidade e conversão.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200/90 shadow-2xs">
            <div className="flex items-center gap-2.5 text-zinc-950 font-bold text-xs sm:text-sm mb-1">
              <Cpu className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Engenharia & Backend</span>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Base sólida em C, C#, Java e Python para regras de negócio, APIs e microsserviços.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200/90 shadow-2xs">
            <div className="flex items-center gap-2.5 text-zinc-950 font-bold text-xs sm:text-sm mb-1">
              <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Banco de Dados & Deploy</span>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Modelagem relacional SQL, persistência segura e deploy otimizado em produção.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
