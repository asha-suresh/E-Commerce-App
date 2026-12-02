import { useCallback, useEffect, useState } from 'react';
import { listCategories } from './api/productApi';

let categoryCache = null;

/** Categories are used by the header and several pages; fetch them once. */
export function useCategories() {
  const [state, setState] = useState({ categories: categoryCache ?? [], loading: !categoryCache });
  useEffect(() => {
    if (categoryCache) return;
    listCategories()
      .then((c) => { categoryCache = c; setState({ categories: c, loading: false }); })
      .catch(() => setState({ categories: [], loading: false }));
  }, []);
  return state;
}

/** Run an async loader and track loading / error / data, with a reload function. */
export function useAsync(loader, deps) {
  const [state, setState] = useState({ loading: true, error: null, data: null });
  const run = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      setState({ loading: false, error: null, data: await loader() });
    } catch (error) {
      setState({ loading: false, error, data: null });
    }
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { run(); }, [run]);
  return { ...state, reload: run };
}
