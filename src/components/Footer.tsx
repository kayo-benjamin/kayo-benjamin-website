import type { Profile } from '../shared/portfolio';

interface FooterProps {
  profile: Profile;
  onOpenPrivacy: () => void;
  onOpenCookiePreferences: () => void;
}

export const Footer = ({ profile, onOpenPrivacy, onOpenCookiePreferences }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-white py-8 text-xs text-zinc-500 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:px-6 md:flex-row">
        <div className="flex flex-col items-center gap-0.5 text-center md:items-start md:text-left">
          <div className="text-sm font-bold text-zinc-900">{profile.name}</div>
          <p className="text-xs text-zinc-500">{profile.role} · {profile.location}</p>
        </div>

        <nav aria-label="Navegação do rodapé" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-zinc-600">
          <a href="#sobre" className="py-0.5 font-medium transition-colors hover:text-zinc-950">Sobre</a>
          <a href="#projetos" className="py-0.5 font-medium transition-colors hover:text-zinc-950">Projetos</a>
          <a href="#fundamentos" className="py-0.5 font-medium transition-colors hover:text-zinc-950">Fundamentos</a>
          <a href="#contato" className="py-0.5 font-medium transition-colors hover:text-zinc-950">Contato</a>
          <button type="button" onClick={onOpenPrivacy} className="cursor-pointer py-0.5 font-medium underline underline-offset-4 transition-colors hover:text-zinc-950">Privacidade (LGPD)</button>
          <button type="button" onClick={onOpenCookiePreferences} className="cursor-pointer py-0.5 font-medium underline underline-offset-4 transition-colors hover:text-zinc-950">Cookies</button>
        </nav>

        <div className="text-center font-mono text-[11px] text-zinc-400 md:text-right">© {currentYear} · Todos os direitos reservados.</div>
      </div>
    </footer>
  );
};
