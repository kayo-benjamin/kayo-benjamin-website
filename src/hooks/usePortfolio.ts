import { useCallback, useEffect, useState } from 'react';
import type { PortfolioSnapshot } from '../shared/portfolio';
import { portfolioApi } from '../services/portfolio-api';

export interface PortfolioState {
  data: PortfolioSnapshot | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
}

export const usePortfolio = (): PortfolioState => {
  const [data, setData] = useState<PortfolioSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      setLoading(true);
      setError(null);

      try {
        const snapshot = await portfolioApi.getSnapshot();
        if (!controller.signal.aborted) setData(snapshot);
      } catch {
        if (!controller.signal.aborted) {
          setError('Não foi possível carregar o portfólio. Verifique sua conexão e tente novamente.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    void load();
    return () => controller.abort();
  }, [attempt]);

  return { data, loading, error, retry };
};
