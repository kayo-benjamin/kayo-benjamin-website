import { z } from 'zod';
import type { ContactSubmission } from '../../shared/portfolio.js';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Informe seu nome.').max(120, 'Nome muito longo.'),
  email: z.string().trim().email('Informe um e-mail válido.').max(254, 'E-mail muito longo.'),
  phone: z.string().trim().max(30, 'Telefone muito longo.').optional().or(z.literal('')),
  message: z.string().trim().min(20, 'Descreva seu projeto com pelo menos 20 caracteres.').max(4_000, 'Mensagem muito longa.'),
  consent: z.literal(true, 'É necessário aceitar a política de privacidade.'),
  website: z.string().max(0).optional(),
});

export type ContactValidation =
  | { ok: true; data: ContactSubmission }
  | { ok: false; fields: Record<string, string[]> };

export const validateContactSubmission = (payload: unknown): ContactValidation => {
  const result = contactSchema.safeParse(payload);

  if (result.success) {
    return { ok: true, data: result.data as ContactSubmission };
  }

  const fields = result.error.issues.reduce<Record<string, string[]>>((errors, issue) => {
    const key = String(issue.path[0] ?? 'form');
    errors[key] = [...(errors[key] ?? []), issue.message];
    return errors;
  }, {});

  return { ok: false, fields };
};

const allowedOrigins = () =>
  (process.env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

export const isAllowedOrigin = (origin: string | undefined): boolean => {
  const origins = allowedOrigins();
  return !origin || origins.length === 0 || origins.includes(origin);
};

export const deliverContactSubmission = async (submission: ContactSubmission): Promise<'accepted' | 'unconfigured'> => {
  if (submission.website) return 'accepted';

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) return 'unconfigured';

  const webhookSecret = process.env.CONTACT_WEBHOOK_SECRET;
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(webhookSecret ? { Authorization: `Bearer ${webhookSecret}` } : {}),
    },
    body: JSON.stringify({
      ...submission,
      website: undefined,
      receivedAt: new Date().toISOString(),
      source: 'kayo-benjamin-portfolio',
    }),
  });

  if (!response.ok) {
    throw new Error(`Falha do provedor de contato: ${response.status}`);
  }

  return 'accepted';
};
