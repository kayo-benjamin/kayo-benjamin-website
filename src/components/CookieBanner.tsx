import React, { useEffect, useState } from 'react';
import { Cookie, X } from 'lucide-react';

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

const storageKey = 'kayo_portfolio_privacy_notice_v2';

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenPrivacy }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(storageKey)) {
      const timer = window.setTimeout(() => setVisible(true), 1_200);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const acknowledge = () => {
    localStorage.setItem(storageKey, 'acknowledged');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside className="fixed bottom-3 inset-x-3 sm:bottom-4 sm:left-auto sm:right-6 sm:max-w-md z-50" aria-label="Aviso de privacidade">
      <div className="p-4 sm:p-5 rounded-2xl bg-white/95 border border-zinc-200 backdrop-blur-xl shadow-xl text-zinc-800 space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2"><Cookie className="w-4.5 h-4.5 text-zinc-900 shrink-0" /><h2 className="font-bold text-xs sm:text-sm text-zinc-950">Privacidade</h2></div>
          <button type="button" onClick={acknowledge} className="p-1 rounded-lg text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100" aria-label="Fechar aviso de privacidade"><X className="w-4 h-4" /></button>
        </div>
        <p className="text-xs text-zinc-600 leading-relaxed">Este site não usa cookies de publicidade. Guardamos apenas a confirmação deste aviso no seu navegador.</p>
        <div className="flex flex-wrap items-center justify-between pt-1 gap-2">
          <button type="button" onClick={onOpenPrivacy} className="text-[11px] text-zinc-500 hover:text-zinc-950 underline underline-offset-2">Ler política</button>
          <button type="button" onClick={acknowledge} className="px-3.5 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold">Entendi</button>
        </div>
      </div>
    </aside>
  );
};
