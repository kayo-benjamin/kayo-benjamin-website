import { useEffect, useRef, useState } from 'react';
import { Check, Cookie, ShieldCheck, X } from 'lucide-react';
import { createCookieConsent, getCookieConsent, saveCookieConsent, type CookieConsent, type OptionalCookieCategory } from '../lib/cookie-consent';

interface CookiePreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CookieOption {
  category: OptionalCookieCategory | 'necessary';
  title: string;
  description: string;
}

const options: CookieOption[] = [
  { category: 'necessary', title: 'Necessários', description: 'Guardam sua escolha de consentimento e mantêm recursos essenciais do site. Estão sempre ativos.' },
  { category: 'preferences', title: 'Preferências', description: 'Reservados para memorizar preferências de interface. Nenhum cookie desta categoria é usado atualmente.' },
  { category: 'analytics', title: 'Métricas', description: 'Reservados para medir uso e desempenho de forma agregada. Nenhum serviço analítico está ativo atualmente.' },
  { category: 'marketing', title: 'Marketing', description: 'Reservados para publicidade ou remarketing. O site não utiliza esta categoria.' },
];

const focusableSelector = 'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const CookiePreferencesModal = ({ isOpen, onClose }: CookiePreferencesModalProps) => {
  const [consent, setConsent] = useState<CookieConsent>(() => getCookieConsent() ?? createCookieConsent());
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    setConsent(getCookieConsent() ?? createCookieConsent());
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateCategory = (category: OptionalCookieCategory, checked: boolean) => {
    setConsent((current) => ({ ...current, [category]: checked }));
  };

  const persist = (nextConsent: CookieConsent) => {
    saveCookieConsent(nextConsent);
    onClose();
  };

  const acceptAll = () => persist(createCookieConsent({ preferences: true, analytics: true, marketing: true }));
  const rejectOptional = () => persist(createCookieConsent());

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-zinc-950/45 p-3.5 backdrop-blur-sm" role="presentation" onMouseDown={onClose}>
      <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="cookie-preferences-title" className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-800 shadow-2xl sm:p-7" onMouseDown={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 border-b border-zinc-100 pb-4">
          <div className="flex gap-3">
            <Cookie className="mt-0.5 h-6 w-6 shrink-0 text-zinc-950" />
            <div>
              <h2 id="cookie-preferences-title" className="text-lg font-bold text-zinc-950 sm:text-xl">Preferências de cookies</h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 sm:text-sm">Você pode alterar ou retirar seu consentimento a qualquer momento.</p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar preferências de cookies" className="rounded-xl p-2 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900"><X className="h-5 w-5" /></button>
        </div>

        <div className="space-y-3 py-5">
          {options.map((option) => {
            const required = option.category === 'necessary';
            const checked = required || consent[option.category];
            return (
              <div key={option.category} className="flex items-start justify-between gap-4 rounded-2xl border border-zinc-200 p-4">
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-bold text-zinc-950">{option.title}{required && <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-zinc-600">Sempre ativo</span>}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">{option.description}</p>
                </div>
                <label className="relative mt-1 inline-flex shrink-0 cursor-pointer items-center">
                  <input type="checkbox" role="switch" aria-label={`Cookies ${option.title}`} checked={checked} disabled={required} onChange={(event) => { if (option.category !== 'necessary') updateCategory(option.category, event.target.checked); }} className="peer sr-only" />
                  <span className="h-6 w-11 rounded-full bg-zinc-300 transition-colors peer-checked:bg-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5" aria-hidden="true" />
                </label>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-2 border-t border-zinc-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <button type="button" onClick={rejectOptional} className="rounded-xl px-4 py-2.5 text-xs font-bold text-zinc-700 transition-colors hover:bg-zinc-100">Recusar opcionais</button>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button type="button" onClick={() => persist(createCookieConsent({ preferences: consent.preferences, analytics: consent.analytics, marketing: consent.marketing }))} className="rounded-xl border border-zinc-300 px-4 py-2.5 text-xs font-bold text-zinc-800 transition-colors hover:bg-zinc-100">Salvar escolhas</button>
            <button type="button" onClick={acceptAll} className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-zinc-800"><Check className="h-4 w-4" />Aceitar todos</button>
          </div>
        </div>
        <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-zinc-500"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />Suas escolhas ficam registradas por até 12 meses e são respeitadas antes de qualquer recurso opcional ser carregado.</p>
      </div>
    </div>
  );
};
