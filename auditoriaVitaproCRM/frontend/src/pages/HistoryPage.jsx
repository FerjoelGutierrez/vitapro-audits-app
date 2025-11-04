import { useEffect, useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import FilterBar from '../components/FilterBar.jsx';
import DataTable from '../components/DataTable.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import apiClient from '../services/apiClient.js';

function HistoryPage() {
  const [filters, setFilters] = useState({});
  const { data: records, refetch } = useFetch('/history', { immediate: false });
  const { data: auditors } = useFetch('/auditors');
  const { data: programmers } = useFetch('/programmers');

  const [search, setSearch] = useState('');

  useEffect(() => {
    refetch(filters);
  }, [filters, refetch]);

  const handleChangeFilters = (nextFilters) => {
    setFilters(nextFilters);
  };

  const filteredRecords = records.filter((record) =>
    !search ||
    record.descripcion?.toLowerCase().includes(search.toLowerCase()) ||
    record.nombre?.toLowerCase().includes(search.toLowerCase())
  );

  const downloadFile = async (format) => {
    const { data } = await apiClient.get('/history/export', {
      params: { ...filters, format },
      responseType: 'blob'
    });
    const url = window.URL.createObjectURL(new Blob([data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', format === 'csv' ? 'historico.csv' : 'historico.xlsx');
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-vitapro-blue dark:text-white">Histórico de Registros</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Consolide IGP y reportes en una sola vista con filtros avanzados.
        </p>
      </div>

      <FilterBar
        filters={filters}
        onChange={handleChangeFilters}
        auditors={auditors}
        programmers={programmers}
        tipos={['IGP', 'SUBESTANDAR']}
      />

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar por descripción o auditor"
          className="w-full md:w-1/2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
        />
        <div className="flex gap-3">
          <button
            onClick={() => downloadFile('xlsx')}
            className="px-4 py-2 rounded-lg bg-vitapro-blue text-white text-sm shadow"
          >
            Exportar Excel
          </button>
          <button
            onClick={() => downloadFile('csv')}
            className="px-4 py-2 rounded-lg border border-vitapro-blue text-vitapro-blue text-sm"
          >
            Exportar CSV
          </button>
        </div>
      </div>

      <DataTable
        columns={[
          { key: 'tipo', label: 'Tipo' },
          {
            key: 'fecha',
            label: 'Fecha',
            render: (row) => new Date(row.fecha).toLocaleDateString()
          },
          { key: 'descripcion', label: 'Descripción' },
          { key: 'categoria', label: 'Categoría' },
          {
            key: 'estado',
            label: 'Estado',
            render: (row) => row.estado ? <StatusBadge label={row.estado} /> : 'N/A'
          },
          {
            key: 'cumplimiento',
            label: 'Cumplimiento',
            render: (row) => row.cumplimiento || 'N/A'
          },
          { key: 'nombre', label: 'Auditor' }
        ]}
        data={filteredRecords}
        emptyMessage="No hay registros con los filtros actuales"
      />
    </div>
  );
}

export default HistoryPage;
