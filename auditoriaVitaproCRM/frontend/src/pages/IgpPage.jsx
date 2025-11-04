import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import useFetch from '../hooks/useFetch.js';
import apiClient from '../services/apiClient.js';
import DataTable from '../components/DataTable.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import FilterBar from '../components/FilterBar.jsx';

const ESTADOS = ['Hecho', 'En Proceso', 'Pendiente'];
const PRIORIDADES = ['Alta', 'Media', 'Baja'];

function IgpPage() {
  const { data: auditors } = useFetch('/auditors');
  const { data: programmers } = useFetch('/programmers');
  const { data: hallazgos, refetch } = useFetch('/igp');
  const [filters, setFilters] = useState({});
  const [search, setSearch] = useState('');
  const { register, handleSubmit, reset, setValue } = useForm();
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    refetch(filters);
  }, [filters]);

  const filteredData = useMemo(() => {
    if (!search) return hallazgos;
    return hallazgos.filter((item) =>
      [item.descripcion_problema, item.area_problema, item.reportado_por]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(search.toLowerCase()))
    );
  }, [hallazgos, search]);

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
        await apiClient.put(`/igp/${selected.id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await apiClient.post('/igp', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      reset();
      setSelected(null);
      refetch(filters);
    } catch (error) {
      alert(error.response?.data?.message || 'Error al guardar');
    }
  };

  const handleEdit = (item) => {
    setSelected(item);
    Object.entries({
      prioridad: item.prioridad,
      fechaHallazgo: item.fecha_hallazgo,
      estado: item.estado,
      rutinaLean: item.rutina_lean,
      areaUsuario: item.area_usuario,
      responsable: item.responsable,
      descripcionAccion: item.descripcion_accion,
      areaProblema: item.area_problema,
      reportadoPor: item.reportado_por,
      descripcionProblema: item.descripcion_problema,
      planAccion: item.plan_accion,
      comentarios: item.comentarios,
      auditorId: item.auditor_id,
      programadorId: item.programador_id
    }).forEach(([key, value]) => setValue(key, value || ''));
  };

  const handleDelete = async (item) => {
    if (!window.confirm('¿Eliminar hallazgo?')) return;
    await apiClient.delete(`/igp/${item.id}`);
    refetch(filters);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-vitapro-blue dark:text-white">Registro de IGP</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Documente hallazgos con fotografías, plan de acción y estado.
        </p>
      </div>

      <FilterBar
        filters={filters}
        onChange={setFilters}
        auditors={auditors}
        programmers={programmers}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 space-y-4"
        >
          <h2 className="text-lg font-semibold text-vitapro-blue dark:text-white">
            {selected ? 'Editar hallazgo' : 'Nuevo hallazgo'}
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-500">Prioridad</label>
              <select
                {...register('prioridad')}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              >
                <option value="">Seleccionar</option>
                {PRIORIDADES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Fecha</label>
              <input
                type="date"
                {...register('fechaHallazgo', { required: true })}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-500">Estado</label>
              <select
                {...register('estado', { required: true })}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              >
                {ESTADOS.map((estado) => (
                  <option key={estado} value={estado}>
                    {estado}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Rutina Lean</label>
              <input
                {...register('rutinaLean')}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500">Descripción del problema</label>
            <textarea
              {...register('descripcionProblema', { required: true })}
              rows={3}
              className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-500">Área del problema</label>
              <input
                {...register('areaProblema')}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Responsable</label>
              <input
                {...register('responsable')}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-500">Auditor</label>
              <select
                {...register('auditorId', { required: true })}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              >
                <option value="">Seleccionar</option>
                {auditors.map((auditor) => (
                  <option key={auditor.id} value={auditor.id}>
                    {auditor.nombre}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Programador</label>
              <select
                {...register('programadorId')}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              >
                <option value="">No aplica</option>
                {programmers.map((programador) => (
                  <option key={programador.id} value={programador.id}>
                    {programador.nombre}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500">Descripción de acción</label>
            <textarea
              {...register('descripcionAccion')}
              rows={3}
              className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500">Plan de acción / Comentarios</label>
            <textarea
              {...register('planAccion')}
              rows={2}
              className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500">Evidencia (imagen/PDF)</label>
            <input
              type="file"
              accept="image/*,application/pdf"
              {...register('archivo')}
              className="mt-1 w-full text-sm"
            />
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
              placeholder="Buscar por descripción, área o responsable"
              className="w-full md:w-2/3 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
            />
          </div>

          <DataTable
            columns={[
              {
                key: 'fecha_hallazgo',
                label: 'Fecha',
                render: (row) => new Date(row.fecha_hallazgo).toLocaleDateString()
              },
              { key: 'descripcion_problema', label: 'Descripción' },
              { key: 'area_problema', label: 'Área' },
              {
                key: 'estado',
                label: 'Estado',
                render: (row) => <StatusBadge label={row.estado} />
              },
              {
                key: 'auditor_nombre',
                label: 'Auditor'
              }
            ]}
            data={filteredData}
            actions={(row) => (
              <div className="flex items-center gap-2">
                <button className="text-vitapro-blue text-sm" onClick={() => handleEdit(row)}>
                  Editar
                </button>
                <a
                  className="text-vitapro-light text-sm"
                  href={row.imagen_evidencia}
                  target="_blank"
                  rel="noreferrer"
                >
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

export default IgpPage;
