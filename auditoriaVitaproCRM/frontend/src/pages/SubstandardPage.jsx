import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import useFetch from '../hooks/useFetch.js';
import apiClient from '../services/apiClient.js';
import DataTable from '../components/DataTable.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import FilterBar from '../components/FilterBar.jsx';

const TIPOS_AUDITORIA = ['IGP', 'ISO', 'BPM', 'Seguridad'];

function SubstandardPage() {
  const { data: auditors } = useFetch('/auditors');
  const { data: reportes, refetch } = useFetch('/substandard');
  const [filters, setFilters] = useState({});
  const [search, setSearch] = useState('');
  const { register, handleSubmit, reset, setValue } = useForm();
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const requestFilters = { ...filters };
    if (requestFilters.tipoHallazgo) {
      requestFilters.tipo = requestFilters.tipoHallazgo;
    }
    delete requestFilters.tipoHallazgo;
    refetch(requestFilters);
  }, [filters, refetch]);

  const filtered = useMemo(() => {
    if (!search) return reportes;
    return reportes.filter((row) =>
      [row.observaciones, row.factor, row.usuario_reporte]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(search.toLowerCase()))
    );
  }, [reportes, search]);

  const onSubmit = async (values) => {
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        formData.append(key, value);
      }
    });
    if (values.archivo?.[0]) {
      formData.append('archivo', values.archivo[0]);
    }
    try {
      if (selected) {
        await apiClient.put(`/substandard/${selected.id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await apiClient.post('/substandard', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      reset();
      setSelected(null);
      refetch(filters);
    } catch (error) {
      alert(error.response?.data?.message || 'Error al guardar reporte');
    }
  };

  const handleEdit = (row) => {
    setSelected(row);
    Object.entries({
      tipo: row.tipo,
      puntajeAuditoria: row.puntaje_auditoria,
      departamento: row.departamento,
      factor: row.factor,
      puntajeFactor: row.puntaje_factor,
      subfactor: row.subfactor,
      puntajeSubfactor: row.puntaje_subfactor,
      observaciones: row.observaciones,
      usuario: row.usuario_reporte,
      fecha: row.fecha_reporte,
      auditorId: row.auditor_id
    }).forEach(([key, value]) => setValue(key, value || ''));
  };

  const handleDelete = async (row) => {
    if (!window.confirm('¿Eliminar reporte?')) return;
    await apiClient.delete(`/substandard/${row.id}`);
    refetch(filters);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-vitapro-blue dark:text-white">Reportes de Actos Subestándar</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Calcule el nivel de riesgo y cumplimiento basado en factores auditados.
        </p>
      </div>

      <FilterBar filters={filters} onChange={setFilters} auditors={auditors} tipos={TIPOS_AUDITORIA} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 space-y-4"
        >
          <h2 className="text-lg font-semibold text-vitapro-blue dark:text-white">
            {selected ? 'Editar reporte' : 'Nuevo reporte'}
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-500">Tipo auditoría</label>
              <select
                {...register('tipo', { required: true })}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              >
                <option value="">Seleccionar</option>
                {TIPOS_AUDITORIA.map((tipo) => (
                  <option key={tipo} value={tipo}>
                    {tipo}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Fecha</label>
              <input
                type="date"
                {...register('fecha', { required: true })}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-500">Departamento</label>
              <input
                {...register('departamento', { required: true })}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Auditor</label>
              <select
                {...register('auditorId', { required: true })}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              >
                <option value="">Seleccionar</option>
                {auditors.map((auditor) => (
                  <option value={auditor.id} key={auditor.id}>
                    {auditor.nombre}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-500">Factor</label>
              <input
                {...register('factor')}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Puntaje factor</label>
              <input
                type="number"
                {...register('puntajeFactor')}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-500">Subfactor</label>
              <input
                {...register('subfactor')}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Puntaje subfactor</label>
              <input
                type="number"
                {...register('puntajeSubfactor')}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-500">Puntaje auditoría</label>
              <input
                type="number"
                {...register('puntajeAuditoria')}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Usuario evaluado</label>
              <input
                {...register('usuario', { required: true })}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500">Observaciones</label>
            <textarea
              {...register('observaciones')}
              rows={3}
              className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500">Evidencias</label>
            <input type="file" accept="image/*,application/pdf" {...register('archivo')} className="mt-1 w-full text-sm" />
          </div>

          <div className="flex gap-3">
            <button type="submit" className="flex-1 py-2 rounded-lg bg-vitapro-blue text-white font-semibold">
              Guardar
            </button>
            {selected && (
              <button
                type="button"
                onClick={() => {
                  reset();
                  setSelected(null);
                }}
                className="px-4 py-2 rounded-lg border border-vitapro-blue text-vitapro-blue"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>

        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por observaciones o factor"
              className="w-full md:w-2/3 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
            />
          </div>

          <DataTable
            columns={[
              {
                key: 'fecha_reporte',
                label: 'Fecha',
                render: (row) => new Date(row.fecha_reporte).toLocaleDateString()
              },
              { key: 'tipo', label: 'Tipo' },
              { key: 'departamento', label: 'Departamento' },
              {
                key: 'cumplimiento',
                label: 'Cumplimiento',
                render: (row) => `${row.cumplimiento || 0}%`
              },
              {
                key: 'nivel_riesgo',
                label: 'Riesgo',
                render: (row) => <StatusBadge label={row.nivel_riesgo} />
              }
            ]}
            data={filtered}
            actions={(row) => (
              <div className="flex items-center gap-2">
                <button className="text-vitapro-blue text-sm" onClick={() => handleEdit(row)}>
                  Editar
                </button>
                <a className="text-vitapro-light text-sm" href={row.imagen_evidencia} target="_blank" rel="noreferrer">
                  Evidencia
                </a>
                <button className="text-status-red text-sm" onClick={() => handleDelete(row)}>
                  Eliminar
                </button>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
}

export default SubstandardPage;
