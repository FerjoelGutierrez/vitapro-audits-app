import { useState } from 'react';
import { useForm } from 'react-hook-form';
import useFetch from '../hooks/useFetch.js';
import apiClient from '../services/apiClient.js';
import DataTable from '../components/DataTable.jsx';
import { useAuth } from '../context/AuthContext.jsx';

function AuditorsPage() {
  const { data: auditors, refetch } = useFetch('/auditors');
  const { data: programmers } = useFetch('/programmers');
  const { user } = useAuth();
  const { register, handleSubmit, reset, setValue } = useForm();
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState(null);

  const onSubmit = async (values) => {
    try {
      setMessage(null);
      if (selected) {
        await apiClient.put(`/auditors/${selected.id}`, values);
      } else {
        await apiClient.post('/auditors', values);
      }
      reset();
      setSelected(null);
      await refetch();
      setMessage('Cambios guardados correctamente');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error al guardar');
    }
  };

  const handleEdit = (auditor) => {
    setSelected(auditor);
    Object.entries({
      anio: auditor.anio,
      nombre: auditor.nombre,
      areaBase: auditor.area_base,
      programadorId: auditor.programador_id,
      pais: auditor.pais
    }).forEach(([key, value]) => setValue(key, value || ''));
  };

  const handleDelete = async (auditor) => {
    if (!window.confirm('¿Eliminar auditor seleccionado?')) return;
    await apiClient.delete(`/auditors/${auditor.id}`);
    refetch();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-vitapro-blue dark:text-white">Gestión de Auditores</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Cree, edite y asigne auditores a programadores y países.
        </p>
      </div>

      {user?.rol === 'Administrador' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="lg:col-span-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 space-y-4"
          >
            <h2 className="text-lg font-semibold text-vitapro-blue dark:text-white">
              {selected ? 'Editar auditor' : 'Nuevo auditor'}
            </h2>
            <div>
              <label className="text-xs font-semibold text-slate-500">Nombre completo</label>
              <input
                {...register('nombre', { required: true })}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-500">Año</label>
                <input
                  type="number"
                  {...register('anio')}
                  className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500">País</label>
                <input
                  {...register('pais')}
                  className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Área base</label>
              <input
                {...register('areaBase')}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Programador asignado</label>
              <select
                {...register('programadorId')}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
              >
                <option value="">Sin asignación</option>
                {programmers.map((programador) => (
                  <option key={programador.id} value={programador.id}>
                    {programador.nombre}
                  </option>
                ))}
              </select>
            </div>

            {message && <p className="text-xs text-vitapro-blue dark:text-vitapro-light">{message}</p>}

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

          <div className="lg:col-span-2">
            <DataTable
              columns={[
                { key: 'nombre', label: 'Auditor' },
                { key: 'anio', label: 'Año' },
                { key: 'pais', label: 'País' },
                {
                  key: 'area_base',
                  label: 'Área Base',
                  render: (row) => row.area_base || 'No asignada'
                },
                {
                  key: 'programador_nombre',
                  label: 'Programador',
                  render: (row) => row.programador_nombre || 'No asignado'
                }
              ]}
              data={auditors}
              actions={(row) => (
                <div className="flex items-center gap-2">
                  <button className="text-vitapro-blue text-sm" onClick={() => handleEdit(row)}>
                    Editar
                  </button>
                  <button className="text-status-red text-sm" onClick={() => handleDelete(row)}>
                    Eliminar
                  </button>
                </div>
              )}
            />
          </div>
        </div>
      )}

        {user?.rol !== 'Administrador' && (
          <DataTable
            columns={[
              { key: 'nombre', label: 'Auditor' },
              { key: 'anio', label: 'Año' },
              { key: 'pais', label: 'País' },
              {
                key: 'programador_nombre',
                label: 'Programador',
                render: (row) => row.programador_nombre || 'Sin asignar'
              }
            ]}
            data={auditors}
            emptyMessage="No hay auditores registrados"
          />
        )}
    </div>
  );
}

export default AuditorsPage;
