import type { ApiError, ContactSubmission, PortfolioSnapshot } from '../shared/portfolio';

export class PortfolioApiError extends Error {
  public readonly status: number;
  public readonly fields: Record<string, string[]> | undefined;

  constructor(
    message: string,
    status: number,
    fields?: Record<string, string[]>,
  ) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(path, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...init?.headers,
    },
  });

  const payload = await response.json().catch(() => undefined) as T | ApiError | undefined;
  if (!response.ok) {
    const error = payload as ApiError | undefined;
    throw new PortfolioApiError(
      error?.error.message ?? 'Não foi possível concluir a solicitação.',
      response.status,
      error?.error.fields,
    );
  }

  return payload as T;
};

export const portfolioApi = {
  getSnapshot: () => request<PortfolioSnapshot>('/api/portfolio'),
  submitContact: (submission: ContactSubmission) => request<{ message: string }>('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(submission),
  }),
};
