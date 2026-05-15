import { useCallback, useEffect, useRef, useState } from 'react';

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

export const useAsync = <T,>(
  loader: () => Promise<T>,
  deps: unknown[],
): AsyncState<T> & { reload: () => void } => {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: true,
    error: null,
  });
  const activeRef = useRef(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const stableLoader = useCallback(loader, deps);

  const run = useCallback(() => {
    const id = ++activeRef.current;
    setState((prev) => ({ ...prev, loading: true, error: null }));
    stableLoader()
      .then((data) => {
        if (id !== activeRef.current) return;
        setState({ data, loading: false, error: null });
      })
      .catch((error: unknown) => {
        if (id !== activeRef.current) return;
        const normalized =
          error instanceof Error ? error : new Error(String(error));
        setState({ data: null, loading: false, error: normalized });
      });
  }, [stableLoader]);

  useEffect(() => {
    run();
    return () => {
      activeRef.current += 1;
    };
  }, [run]);

  return { ...state, reload: run };
};
