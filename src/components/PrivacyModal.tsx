import { useEffect, useRef } from 'react';
import { FileText, Lock, ShieldCheck, X } from 'lucide-react';
import type { Profile } from '../shared/portfolio';

interface PrivacyModalProps {
  profile: Profile;
  isOpen: boolean;
  onClose: () => void;
  onOpenCookiePreferences: () => void;
}

const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const PrivacyModal = ({ profile, isOpen, onClose, onOpenCookiePreferences }: PrivacyModalProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/40 p-3.5 backdrop-blur-sm sm:p-4 md:p-6" role="presentation" onMouseDown={onClose}>
      <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="privacy-modal-title" aria-describedby="privacy-modal-description" className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-800 shadow-2xl sm:max-h-[90vh] sm:p-7 md:p-8" onMouseDown={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-3 sm:pb-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 shrink-0 text-zinc-950 sm:h-6 sm:w-6" />
            <h2 id="privacy-modal-title" className="truncate text-base font-bold text-zinc-950 sm:text-xl">Política de Privacidade e LGPD</h2>
          </div>
          <button type="button" onClick={onClose} className="rounded-xl p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 sm:p-2" aria-label="Fechar modal"><X className="h-5 w-5" /></button>
        </div>

        <div id="privacy-modal-description" className="space-y-4 text-xs leading-relaxed text-zinc-600 sm:text-sm">
          <p>Esta política explica como os dados de contato enviados pelo portfólio de <strong className="text-zinc-950">{profile.name}</strong> são tratados. O formulário solicita somente nome, e-mail, telefone opcional e mensagem para retorno profissional e orçamento.</p>
          <div className="space-y-1"><h3 className="flex items-center gap-2 text-xs font-bold text-zinc-950 sm:text-sm"><FileText className="h-4 w-4" />1. Finalidade e retenção</h3><p>Os dados são encaminhados ao canal de atendimento configurado e usados exclusivamente para responder à solicitação. Não há comercialização de dados nem uso para publicidade comportamental.</p></div>
          <div className="space-y-1"><h3 className="flex items-center gap-2 text-xs font-bold text-zinc-950 sm:text-sm"><Lock className="h-4 w-4" />2. Cookies e preferências</h3><p>Um cookie essencial registra sua escolha de consentimento por até 12 meses. Preferências, métricas e marketing permanecem desativados até autorização explícita; nenhum serviço de métricas ou publicidade está ativo neste momento. As fontes são fornecidas pelo Google Fonts e os links de contato direcionam para WhatsApp ou seu cliente de e-mail.</p><button type="button" onClick={onOpenCookiePreferences} className="mt-2 font-semibold text-zinc-950 underline underline-offset-2">Gerenciar preferências de cookies</button></div>
          <div className="space-y-1"><h3 className="flex items-center gap-2 text-xs font-bold text-zinc-950 sm:text-sm"><ShieldCheck className="h-4 w-4" />3. Direitos do titular</h3><p>Para confirmar, corrigir ou solicitar exclusão dos dados enviados, entre em contato por <a href={`mailto:${profile.email}`} className="break-all font-semibold text-zinc-950 underline">{profile.email}</a>.</p></div>
        </div>

        <div className="flex justify-end border-t border-zinc-100 pt-3 sm:pt-4"><button type="button" onClick={onClose} className="w-full rounded-xl bg-zinc-950 px-6 py-2.5 text-xs font-bold text-white hover:bg-zinc-800 sm:w-auto">Entendido</button></div>
      </div>
    </div>
  );
};
