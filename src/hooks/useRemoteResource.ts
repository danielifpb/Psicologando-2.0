import { useCallback, useEffect, useState } from 'react';

type State<T> = { status: 'loading' | 'success' | 'empty' | 'error'; data: T[]; message?: string };

export function useRemoteResource<T>(loader: (signal: AbortSignal) => Promise<T[]>) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<State<T>>({ status: 'loading', data: [] });
  const retry = useCallback(() => setAttempt((value) => value + 1), []);
  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading', data: [] });
    loader(controller.signal).then((data) => setState({ status: data.length ? 'success' : 'empty', data })).catch((error: unknown) => {
      if (!controller.signal.aborted) setState({ status: 'error', data: [], message: error instanceof Error ? error.message : 'Não foi possível carregar.' });
    });
    return () => controller.abort();
  }, [loader, attempt]);
  return { ...state, retry };
}
