import React, { useEffect } from 'react';
import { ShieldCheck, X, FileText, Lock } from 'lucide-react';
import { contactInfo } from '../data/repositories';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-4 md:p-6 bg-zinc-950/40 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div
        className="bg-white border border-zinc-200 rounded-3xl max-w-2xl w-full p-5 sm:p-7 md:p-8 space-y-5 sm:space-y-6 shadow-2xl relative text-zinc-800 overflow-y-auto max-h-[85vh] sm:max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-zinc-100 gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-zinc-950 shrink-0" />
            <h3 id="privacy-modal-title" className="text-base sm:text-xl font-bold text-zinc-950 truncate">
              Política de Privacidade & LGPD
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-xl text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer shrink-0"
            aria-label="Fechar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="space-y-4 text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
          <p>
            Esta política visa transparentar como os dados pessoais e de contato são tratados no portfólio profissional de <strong className="text-zinc-950">{contactInfo.name}</strong>, em conformidade com a <strong className="text-zinc-950 font-semibold">Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018)</strong>.
          </p>

          <div className="space-y-1">
            <h4 className="text-xs sm:text-sm font-bold text-zinc-950 flex items-center gap-2">
              <FileText className="w-4 h-4 text-zinc-800 shrink-0" />
              <span>1. Coleta e Finalidade dos Dados</span>
            </h4>
            <p className="text-xs text-zinc-600">
              Quaisquer informações enviadas através de links diretos de WhatsApp ou e-mail são utilizadas estritamente para retorno profissional, orçamentos e alinhamento de projetos. Nenhum dado é comercializado ou compartilhado com terceiros.
            </p>
          </div>

          <div className="space-y-1">
            <h4 className="text-xs sm:text-sm font-bold text-zinc-950 flex items-center gap-2">
              <Lock className="w-4 h-4 text-zinc-800 shrink-0" />
              <span>2. Cookies e Métricas</span>
            </h4>
            <p className="text-xs text-zinc-600">
              Este site não utiliza cookies invasivos ou rastreadores de publicidade. Apenas preferências de consentimento local (armazenadas no <code className="bg-zinc-100 px-1 py-0.5 rounded text-zinc-900 font-mono">localStorage</code>) são mantidas.
            </p>
          </div>

          <div className="space-y-1">
            <h4 className="text-xs sm:text-sm font-bold text-zinc-950 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-zinc-800 shrink-0" />
              <span>3. Direitos do Titular (Art. 18 da LGPD)</span>
            </h4>
            <p className="text-xs text-zinc-600">
              Você pode, a qualquer tempo, solicitar a confirmação ou exclusão de qualquer dado de contato anterior enviando um e-mail para: <a href={`mailto:${contactInfo.email}`} className="text-zinc-950 font-semibold underline break-all">{contactInfo.email}</a>.
            </p>
          </div>
        </div>

        {/* Footer Action */}
        <div className="pt-3 sm:pt-4 border-t border-zinc-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-bold text-xs transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
