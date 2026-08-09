import React from 'react';
import type { Profile } from '../shared/portfolio';

interface FooterProps {
  profile: Profile;
  onOpenPrivacy: () => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onOpenPrivacy }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-zinc-200 py-8 sm:py-10 text-zinc-500 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center md:items-start gap-0.5 text-center md:text-left">
          <div className="text-zinc-900 font-bold text-sm">
            {profile.name}
          </div>
          <p className="text-zinc-500 text-xs">
            {profile.role} · {profile.location}
          </p>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-zinc-600 text-xs">
          <a href="#sobre" className="hover:text-zinc-950 transition-colors py-0.5 font-medium">Sobre</a>
          <a href="#projetos" className="hover:text-zinc-950 transition-colors py-0.5 font-medium">Projetos</a>
          <a href="#fundamentos" className="hover:text-zinc-950 transition-colors py-0.5 font-medium">Fundamentos</a>
          <a href="#contato" className="hover:text-zinc-950 transition-colors py-0.5 font-medium">Contato</a>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="hover:text-zinc-950 transition-colors underline underline-offset-4 cursor-pointer py-0.5 font-medium"
          >
            Privacidade (LGPD)
          </button>
        </div>

        <div className="text-zinc-400 font-mono text-center md:text-right text-[11px]">
          © {currentYear} · Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};
