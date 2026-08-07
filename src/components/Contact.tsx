import React, { useState } from 'react';
import { Mail, MapPin, Copy, Check, Sparkles, ArrowUpRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { contactInfo } from '../data/repositories';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const GithubIcon = () => (
    <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );

  const LinkedinIcon = () => (
    <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26z"/>
    </svg>
  );

  return (
    <section id="contato" className="py-14 sm:py-20 relative bg-white border-t border-zinc-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="p-6 sm:p-10 rounded-3xl bg-zinc-50 border border-zinc-200 shadow-2xs relative overflow-hidden text-center">
          {/* Section Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-zinc-900" />
            <span>Contato & Novos Projetos</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight leading-tight mb-3">
            Pronto para transformar sua ideia em um <span className="underline decoration-zinc-300 underline-offset-4">Sistema Funcional</span>?
          </h2>

          <p className="text-zinc-600 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-8">
            Sites profissionais de alta conversão ou sistemas internos B2B sob medida com velocidade e segurança.
          </p>

          {/* Main Direct CTAs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8 text-left">
            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${contactInfo.whatsappRaw}?text=Ol%C3%A1%20Kayo%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto.`}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 sm:p-6 rounded-2xl bg-zinc-950 text-white font-bold hover:scale-[1.02] active:scale-100 transition-all shadow-sm flex flex-col justify-between space-y-4 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <WhatsAppIcon className="w-6 h-6 fill-emerald-400 shrink-0" />
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform shrink-0 text-zinc-400" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-zinc-400 font-mono">Contato Direto</div>
                <div className="text-base sm:text-lg font-extrabold">{contactInfo.whatsapp}</div>
                <div className="text-xs text-zinc-300 font-normal mt-0.5">Conversar via WhatsApp</div>
              </div>
            </a>

            {/* Email CTA */}
            <div className="group p-5 sm:p-6 rounded-2xl bg-white border border-zinc-200 hover:border-zinc-300 transition-all flex flex-col justify-between space-y-4 shadow-2xs">
              <div className="flex items-center justify-between">
                <Mail className="w-6 h-6 text-zinc-800 shrink-0" />
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Copiar endereço de e-mail"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copiado!' : 'Copiar'}</span>
                </button>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">E-mail Profissional</div>
                <a href={`mailto:${contactInfo.email}`} className="text-xs sm:text-sm font-bold text-zinc-950 hover:underline transition-colors truncate block">
                  {contactInfo.email}
                </a>
                <div className="text-xs text-zinc-500 font-normal mt-0.5">Enviar mensagem formal</div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-4 border-t border-zinc-200">
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-zinc-200 text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 text-xs font-semibold transition-all shadow-2xs"
            >
              <LinkedinIcon />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-400 shrink-0" />
            </a>

            <a
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-zinc-200 text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 text-xs font-semibold transition-all shadow-2xs"
            >
              <GithubIcon />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-400 shrink-0" />
            </a>

            <div className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-zinc-500 font-mono">
              <MapPin className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
              <span>{contactInfo.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
