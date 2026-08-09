import React, { useEffect, useRef } from 'react';
import { FileText, Lock, ShieldCheck, X } from 'lucide-react';
import type { Profile } from '../shared/portfolio';

interface PrivacyModalProps {
  profile: Profile;
  isOpen: boolean;
  onClose: () => void;
}

const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ profile, isOpen, onClose }) => {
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
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-4 md:p-6 bg-zinc-950/40 backdrop-blur-sm" onMouseDown={onClose} role="presentation">
      <div ref={dialogRef} tabIndex={-1} className="bg-white border border-zinc-200 rounded-3xl max-w-2xl w-full p-5 sm:p-7 md:p-8 space-y-5 sm:space-y-6 shadow-2xl relative text-zinc-800 overflow-y-auto max-h-[85vh] sm:max-h-[90vh]" onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="privacy-modal-title" aria-describedby="privacy-modal-description">
        <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-zinc-100 gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-zinc-950 shrink-0" />
            <h2 id="privacy-modal-title" className="text-base sm:text-xl font-bold text-zinc-950 truncate">Política de Privacidade & LGPD</h2>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 sm:p-2 rounded-xl text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 transition-colors" aria-label="Fechar modal"><X className="w-5 h-5" /></button>
        </div>

        <div id="privacy-modal-description" className="space-y-4 text-xs sm:text-sm text-zinc-600 leading-relaxed">
          <p>Esta política explica como os dados de contato enviados pelo portfólio de <strong className="text-zinc-950">{profile.name}</strong> são tratados. O formulário solicita somente nome, e-mail, telefone opcional e mensagem para retorno profissional e orçamento.</p>
          <div className="space-y-1"><h3 className="text-xs sm:text-sm font-bold text-zinc-950 flex items-center gap-2"><FileText className="w-4 h-4" />1. Finalidade e retenção</h3><p>Os dados são encaminhados ao canal de atendimento configurado e usados exclusivamente para responder à solicitação. Não há comercialização de dados nem uso para publicidade comportamental.</p></div>
          <div className="space-y-1"><h3 className="text-xs sm:text-sm font-bold text-zinc-950 flex items-center gap-2"><Lock className="w-4 h-4" />2. Preferências locais e serviços externos</h3><p>O site não utiliza cookies de publicidade. Apenas a preferência do banner é guardada localmente no navegador. As fontes são fornecidas pelo Google Fonts e os links de contato direcionam para WhatsApp ou seu cliente de e-mail.</p></div>
          <div className="space-y-1"><h3 className="text-xs sm:text-sm font-bold text-zinc-950 flex items-center gap-2"><ShieldCheck className="w-4 h-4" />3. Direitos do titular</h3><p>Para confirmar, corrigir ou solicitar exclusão dos dados enviados, entre em contato por <a href={`mailto:${profile.email}`} className="text-zinc-950 font-semibold underline break-all">{profile.email}</a>.</p></div>
        </div>

        <div className="pt-3 sm:pt-4 border-t border-zinc-100 flex justify-end"><button type="button" onClick={onClose} className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-bold text-xs">Entendido</button></div>
      </div>
    </div>
  );
};
