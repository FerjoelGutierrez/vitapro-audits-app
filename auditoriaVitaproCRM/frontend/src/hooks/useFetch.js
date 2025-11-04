import { useCallback, useEffect, useState } from 'react';
import apiClient from '../services/apiClient.js';

function useFetch(url, { immediate = true, initialData = [] } = {}) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const { data: response } = await apiClient.get(url, { params });
      setData(response);
      return response;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [url, immediate, execute]);

  return { data, loading, error, refetch: execute, setData };
}

export default useFetch;
