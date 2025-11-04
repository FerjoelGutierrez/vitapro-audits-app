import { useEffect, useState } from 'react';
import apiClient from '../services/apiClient.js';

function useDashboard(initialFilters = {}) {
  const [filters, setFilters] = useState(initialFilters);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchMetrics = async (override = {}) => {
    setLoading(true);
    try {
      const { data } = await apiClient.get('/dashboard', { params: { ...filters, ...override } });
      setMetrics(data);
      return data;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  return {
    metrics,
    filters,
    setFilters,
    refresh: fetchMetrics,
    loading
  };
}

export default useDashboard;
