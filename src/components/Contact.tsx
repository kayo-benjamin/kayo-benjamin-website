import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin, Send, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import type { Profile } from '../shared/portfolio';
import { PortfolioApiError, portfolioApi } from '../services/portfolio-api';

interface ContactProps {
  profile: Profile;
  onOpenPrivacy: () => void;
}

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
  website: string;
}

const initialForm: ContactFormState = { name: '', email: '', phone: '', message: '', consent: false, website: '' };

export const Contact: React.FC<ContactProps> = ({ profile, onOpenPrivacy }) => {
  const [form, setForm] = useState(initialForm);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2_500);
    } catch {
      setFeedback('Não foi possível copiar o e-mail. Selecione-o manualmente.');
    }
  };

  const updateField = <K extends keyof ContactFormState>(field: K, value: ContactFormState[K]) => {
    setForm((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: [] }));
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    setFieldErrors({});

    try {
      const response = await portfolioApi.submitContact({ ...form, consent: true });
      setFeedback(response.message);
      setForm(initialForm);
    } catch (error) {
      if (error instanceof PortfolioApiError) {
        setFeedback(error.message);
        setFieldErrors(error.fields ?? {});
      } else {
        setFeedback('Ocorreu um erro inesperado. Use o e-mail como alternativa.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contato" className="scroll-mt-24 py-14 sm:py-20 relative bg-white border-t border-zinc-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="p-6 sm:p-10 rounded-3xl bg-zinc-50 border border-zinc-200 shadow-2xs relative overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-zinc-900" />
              <span>Contato & Novos Projetos</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight leading-tight mb-3">Pronto para transformar sua ideia em um <span className="underline decoration-zinc-300 underline-offset-4">Sistema Funcional</span>?</h2>
            <p className="text-zinc-600 text-sm leading-relaxed">Envie o contexto do seu projeto. Sua mensagem é validada pela API e encaminhada de forma segura ao canal de atendimento configurado.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <a href={`https://wa.me/${profile.whatsappRaw}?text=Olá%20Kayo%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto.`} target="_blank" rel="noopener noreferrer" className="block p-5 rounded-2xl bg-zinc-950 text-white hover:bg-zinc-800 transition-colors">
                <WhatsAppIcon className="w-6 h-6 fill-emerald-400 mb-5" />
                <span className="block text-xs uppercase tracking-wider text-zinc-400 font-mono">Contato direto</span>
                <strong className="block text-lg mt-1">{profile.whatsapp}</strong>
                <span className="block text-xs text-zinc-300 mt-1">Conversar via WhatsApp</span>
              </a>
              <div className="p-5 rounded-2xl bg-white border border-zinc-200 shadow-2xs">
                <div className="flex items-center justify-between gap-3">
                  <Mail className="w-5 h-5 text-zinc-800" />
                  <button type="button" onClick={handleCopyEmail} className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-2 py-1 text-xs font-mono text-zinc-700 hover:bg-zinc-200">
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedEmail ? 'Copiado!' : 'Copiar'}
                  </button>
                </div>
                <span className="block mt-4 text-[10px] uppercase tracking-wider text-zinc-500 font-mono">E-mail profissional</span>
                <a href={`mailto:${profile.email}`} className="mt-1 block break-all text-sm font-bold text-zinc-950 hover:underline">{profile.email}</a>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 text-xs text-zinc-500 font-mono"><MapPin className="w-3.5 h-3.5 text-zinc-700" />{profile.location}</div>
            </div>

            <form onSubmit={submit} className="lg:col-span-3 rounded-2xl bg-white border border-zinc-200 p-5 sm:p-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 text-xs font-bold text-zinc-800">Nome
                  <input value={form.name} onChange={(event) => updateField('name', event.target.value)} autoComplete="name" className="w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200" aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined} />
                  {fieldErrors.name && <span id="contact-name-error" className="block font-normal text-red-700">{fieldErrors.name[0]}</span>}
                </label>
                <label className="space-y-1.5 text-xs font-bold text-zinc-800">E-mail
                  <input type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} autoComplete="email" className="w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200" aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined} />
                  {fieldErrors.email && <span id="contact-email-error" className="block font-normal text-red-700">{fieldErrors.email[0]}</span>}
                </label>
              </div>
              <label className="space-y-1.5 text-xs font-bold text-zinc-800">Telefone <span className="font-normal text-zinc-500">(opcional)</span>
                <input type="tel" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} autoComplete="tel" className="w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200" />
              </label>
              <label className="space-y-1.5 text-xs font-bold text-zinc-800">Como posso ajudar?
                <textarea value={form.message} onChange={(event) => updateField('message', event.target.value)} rows={5} className="w-full resize-y rounded-xl border border-zinc-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200" aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined} />
                {fieldErrors.message && <span id="contact-message-error" className="block font-normal text-red-700">{fieldErrors.message[0]}</span>}
              </label>
              <label className="hidden" aria-hidden="true">Não preencha este campo
                <input value={form.website} onChange={(event) => updateField('website', event.target.value)} tabIndex={-1} autoComplete="off" />
              </label>
              <label className="flex items-start gap-2 text-xs text-zinc-600 cursor-pointer">
                <input type="checkbox" checked={form.consent} onChange={(event) => updateField('consent', event.target.checked)} className="mt-0.5" aria-invalid={Boolean(fieldErrors.consent)} />
                <span>Li e concordo com a <button type="button" onClick={onOpenPrivacy} className="font-semibold text-zinc-950 underline">política de privacidade</button>.</span>
              </label>
              {fieldErrors.consent && <p className="text-xs text-red-700">{fieldErrors.consent[0]}</p>}
              {feedback && <p role="status" className="rounded-xl bg-zinc-100 px-3 py-2 text-sm text-zinc-700">{feedback}</p>}
              <button type="submit" disabled={submitting} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-bold text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60">
                <Send className="w-4 h-4" />
                {submitting ? 'Enviando…' : 'Enviar mensagem'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
