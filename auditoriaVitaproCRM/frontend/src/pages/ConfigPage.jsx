import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import useFetch from '../hooks/useFetch.js';
import apiClient from '../services/apiClient.js';
import DataTable from '../components/DataTable.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const CONFIG_TYPES = ['Pais', 'Categoria', 'TipoIGP', 'Estado', 'Area'];

function ConfigPage() {
  const { user } = useAuth();
  const { data: config, refetch } = useFetch('/config');
  const { register, handleSubmit, reset } = useForm();

  const grouped = useMemo(() => {
    return config.reduce((acc, item) => {
      if (!acc[item.tipo]) acc[item.tipo] = [];
      acc[item.tipo].push(item);
      return acc;
    }, {});
  }, [config]);

  if (user?.rol !== 'Administrador') {
    return (
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <h1 className="text-xl font-semibold text-vitapro-blue dark:text-white">Acceso restringido</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          Solo los administradores pueden modificar la configuración global del sistema.
        </p>
      </div>
    );
  }

  const onSubmit = async (values) => {
    await apiClient.post('/config', values);
    reset();
    refetch();
  };

  const handleDelete = async (item) => {
    if (!window.confirm('¿Eliminar elemento de configuración?')) return;
    await apiClient.delete(`/config/${item.id}`);
    refetch();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-vitapro-blue dark:text-white">Configuración general</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Defina países, categorías, tipos de IGP y estados del sistema.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6"
      >
        <div>
          <label className="text-xs font-semibold text-slate-500">Tipo</label>
          <select
            {...register('tipo', { required: true })}
            className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
          >
            <option value="">Seleccionar</option>
            {CONFIG_TYPES.map((tipo) => (
              <option key={tipo} value={tipo}>
                {tipo}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500">Nombre</label>
          <input
            {...register('nombre', { required: true })}
            className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-xs font-semibold text-slate-500">Descripción</label>
          <input
            {...register('descripcion')}
            className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
          />
        </div>
        <div className="md:col-span-4 flex justify-end">
          <button type="submit" className="px-4 py-2 rounded-lg bg-vitapro-blue text-white">Agregar</button>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(grouped).map(([tipo, items]) => (
          <div key={tipo} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-vitapro-blue dark:text-white mb-4">{tipo}</h2>
            <DataTable
              columns={[
                { key: 'nombre', label: 'Nombre' },
                { key: 'descripcion', label: 'Descripción', render: (row) => row.descripcion || '—' }
              ]}
              data={items}
              actions={(row) => (
                <button className="text-status-red text-sm" onClick={() => handleDelete(row)}>
                  Eliminar
                </button>
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ConfigPage;
