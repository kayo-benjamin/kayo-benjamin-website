import { useEffect, useState } from 'react';
import { Cookie } from 'lucide-react';
import { COOKIE_CONSENT_CHANGED_EVENT, createCookieConsent, getCookieConsent, saveCookieConsent } from '../lib/cookie-consent';

interface CookieBannerProps {
  onOpenPrivacy: () => void;
  onOpenPreferences: () => void;
}

export const CookieBanner = ({ onOpenPrivacy, onOpenPreferences }: CookieBannerProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getCookieConsent()) return;

    const timer = window.setTimeout(() => setVisible(true), 1_200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const hideAfterChoice = () => setVisible(false);
    window.addEventListener(COOKIE_CONSENT_CHANGED_EVENT, hideAfterChoice);
    return () => window.removeEventListener(COOKIE_CONSENT_CHANGED_EVENT, hideAfterChoice);
  }, []);

  const save = (acceptOptional: boolean) => {
    saveCookieConsent(createCookieConsent({ preferences: acceptOptional, analytics: acceptOptional, marketing: acceptOptional }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside className="fixed bottom-3 inset-x-3 z-50 sm:bottom-4 sm:left-auto sm:right-6 sm:max-w-lg" aria-label="Preferências de cookies">
      <div className="space-y-2.5 rounded-2xl border border-zinc-200 bg-white/95 p-4 text-zinc-800 shadow-xl backdrop-blur-xl sm:p-5">
        <div className="flex items-center gap-2"><Cookie className="h-5 w-5 shrink-0 text-zinc-900" /><h2 className="text-sm font-bold text-zinc-950">Sua privacidade</h2></div>
        <p className="text-xs leading-relaxed text-zinc-600">Usamos um cookie essencial para registrar sua escolha. Cookies opcionais de preferências, métricas e marketing só serão usados com a sua autorização.</p>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button type="button" onClick={onOpenPrivacy} className="text-[11px] text-zinc-500 underline underline-offset-2 hover:text-zinc-950">Ler política</button>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => save(false)} className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-bold text-zinc-800 hover:bg-zinc-100">Recusar opcionais</button>
            <button type="button" onClick={onOpenPreferences} className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-bold text-zinc-800 hover:bg-zinc-100">Personalizar</button>
            <button type="button" onClick={() => save(true)} className="rounded-lg bg-zinc-950 px-3 py-1.5 text-xs font-bold text-white hover:bg-zinc-800">Aceitar todos</button>
          </div>
        </div>
      </div>
    </aside>
  );
};
