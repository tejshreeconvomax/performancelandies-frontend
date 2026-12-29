import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Calls load() when the page opens and again whenever `key` changes. While the
 * next answer is on its way `data` keeps the previous one.
 */
export default function useApi(load, key = '') {
  const latestLoad = useRef(load);
  latestLoad.current = load;
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ data: null, error: null, loading: true });

  useEffect(() => {
    let current = true;
    setState((previous) => ({ ...previous, error: null, loading: true }));
    latestLoad.current().then(
      (data) => { if (current) setState({ data, error: null, loading: false }); },
      (error) => { if (current) setState({ data: null, error, loading: false }); },
    );
    return () => { current = false; };
  }, [key, attempt]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);
  return { ...state, retry };
}
