import React, { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenPrivacy }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('kayo_portfolio_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = (type: 'essential' | 'all') => {
    localStorage.setItem('kayo_portfolio_cookie_consent', type);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-3 inset-x-3 sm:bottom-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-in fade-in slide-in-from-bottom-5 duration-200">
      <div className="p-4 sm:p-5 rounded-2xl bg-white/95 border border-zinc-200 backdrop-blur-xl shadow-xl text-zinc-800 space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <Cookie className="w-4.5 h-4.5 text-zinc-900 shrink-0" />
            <h4 className="font-bold text-xs sm:text-sm text-zinc-950">Privacidade & Cookies</h4>
          </div>
          <button
            type="button"
            onClick={() => handleAccept('essential')}
            className="p-1 rounded-lg text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
            aria-label="Fechar banner de cookies"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-zinc-600 leading-relaxed font-normal">
          Este site utiliza apenas cookies essenciais para navegação e personalização básica, em conformidade com a LGPD (Lei nº 13.709/2018).
        </p>

        <div className="flex flex-wrap items-center justify-between pt-1 gap-2">
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-[11px] text-zinc-500 hover:text-zinc-950 underline underline-offset-2 cursor-pointer"
          >
            Saiba mais
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleAccept('essential')}
              className="px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-semibold transition-colors cursor-pointer"
            >
              Essenciais
            </button>
            <button
              type="button"
              onClick={() => handleAccept('all')}
              className="px-3.5 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold transition-colors shadow-2xs cursor-pointer"
            >
              Aceitar Todos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
