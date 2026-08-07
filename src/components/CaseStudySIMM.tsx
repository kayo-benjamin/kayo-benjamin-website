import React from 'react';
import { Database, Shield, Cpu, BarChart3, Users, ArrowRight } from 'lucide-react';

export const CaseStudySIMM: React.FC = () => {
  return (
    <section id="case-simm" className="py-14 sm:py-20 relative bg-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="p-6 sm:p-10 rounded-3xl bg-zinc-50 border border-zinc-200/90 shadow-2xs relative overflow-hidden">
          {/* Section Tag */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
            <BarChart3 className="w-3.5 h-3.5 text-zinc-900" />
            <span>Case Study B2B em Destaque</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Case Info Column */}
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight leading-tight">
                SIMM — Sistema Integrado de <span className="underline decoration-zinc-300 underline-offset-4">Comissões</span>
              </h2>

              <p className="text-zinc-600 text-xs sm:text-sm md:text-base leading-relaxed">
                Plataforma web corporativa projetada para automatizar repasses e regras de comissão comercial para equipes distribuídas.
              </p>

              {/* Problem / Solution Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-white border border-zinc-200">
                  <div className="text-zinc-900 font-mono font-bold text-xs uppercase mb-1">O Desafio</div>
                  <p className="text-zinc-600 text-xs leading-relaxed">
                    Processo manual em planilhas desconectadas, falhas de cálculo e atrasos no fechamento mensal.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-zinc-200">
                  <div className="text-emerald-700 font-mono font-bold text-xs uppercase mb-1">A Solução</div>
                  <p className="text-zinc-600 text-xs leading-relaxed">
                    Motor de regras automático em Supabase, cálculo em tempo real e isolamento seguro por Row Level Security (RLS).
                  </p>
                </div>
              </div>

              {/* Architecture Highlights */}
              <div className="space-y-2 pt-1">
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-wider font-semibold">
                  Pilares de Arquitetura & Segurança
                </h4>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-700">
                  <li className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-zinc-200">
                    <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Supabase RLS Multi-Tenant</span>
                  </li>
                  <li className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-zinc-200">
                    <Users className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Perfis: Vendedor, Gerente, Diretoria</span>
                  </li>
                  <li className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-zinc-200">
                    <Database className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>Modelagem SQL PostgreSQL</span>
                  </li>
                  <li className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-zinc-200">
                    <Cpu className="w-4 h-4 text-zinc-900 shrink-0" />
                    <span>React + TypeScript (Lovable)</span>
                  </li>
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <a
                  href="https://comissoes-simm.lovable.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-zinc-950 hover:bg-zinc-800 text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-sm transition-all hover:scale-[1.01] active:scale-95"
                >
                  <span>Acessar Sistema SIMM em Homologação</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Architecture Visual Diagram Column */}
            <div className="lg:col-span-5">
              <div className="p-5 rounded-2xl bg-white border border-zinc-200 space-y-3.5 shadow-2xs">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-2.5">
                  <span className="text-xs font-mono text-zinc-800 font-bold uppercase">
                    Fluxo de Arquitetura
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                </div>

                {/* Node 1: Client Application */}
                <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-center">
                  <div className="text-xs font-bold text-zinc-900">Frontend (React + TS)</div>
                  <div className="text-[10px] text-zinc-500 font-mono">Interface Lovable · UI Responsiva</div>
                </div>

                <div className="text-center text-zinc-400 font-mono text-[10px]">↓ REST / Realtime Client</div>

                {/* Node 2: Supabase Security Layer */}
                <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-center">
                  <div className="text-xs font-bold text-emerald-900">Supabase Auth & RLS Policy</div>
                  <div className="text-[10px] text-emerald-700 font-mono">Validação JWT + Regras de Linha</div>
                </div>

                <div className="text-center text-zinc-400 font-mono text-[10px]">↓ SQL Authenticated Query</div>

                {/* Node 3: PostgreSQL Database */}
                <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-center">
                  <div className="text-xs font-bold text-blue-900">PostgreSQL Engine</div>
                  <div className="text-[10px] text-blue-700 font-mono">Tabelas de Vendas & Comissões</div>
                </div>

                <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-200 text-[10px] text-zinc-500 text-center font-mono">
                  Isolamento total de dados e regras por representante.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
