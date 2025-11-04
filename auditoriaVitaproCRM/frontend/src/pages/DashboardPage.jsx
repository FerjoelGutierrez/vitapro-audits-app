import { useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { CheckCircleIcon, ExclamationTriangleIcon, ClipboardDocumentListIcon } from '@heroicons/react/24/outline';
import useDashboard from '../hooks/useDashboard.js';
import KpiCard from '../components/KpiCard.jsx';
import FilterBar from '../components/FilterBar.jsx';
import useFetch from '../hooks/useFetch.js';

const COLORS = ['#008ECC', '#76B5C5', '#F0A202', '#D95D39', '#2E8B57'];

function DashboardPage() {
  const { metrics, filters, setFilters, refresh, loading } = useDashboard();
  const { data: auditors } = useFetch('/auditors');
  const { data: programmers } = useFetch('/programmers');

  const kpis = useMemo(() => {
    if (!metrics) return [];
    return [
      {
        title: '% Cumplimiento IGP',
        value: `${metrics.igp.cumplimiento}%`,
        description: 'Promedio global de inspecciones',
        icon: CheckCircleIcon,
        tone: 'success'
      },
      {
        title: 'Hallazgos totales',
        value: metrics.igp.total,
        description: `${metrics.igp.cerrados} cerrados • ${metrics.igp.pendientes} pendientes`,
        icon: ClipboardDocumentListIcon
      },
      {
        title: 'Cumplimiento Actos Subestándar',
        value: `${metrics.reportes.cumplimiento}%`,
        description: 'Basado en el puntaje declarado',
        icon: ExclamationTriangleIcon,
        tone: metrics.reportes.cumplimiento > 80 ? 'success' : metrics.reportes.cumplimiento > 60 ? 'warning' : 'danger'
      }
    ];
  }, [metrics]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-vitapro-blue dark:text-white">Dashboard Gerencial</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Visualice métricas clave, tendencias y cumplimiento en tiempo real.
          </p>
        </div>
        <button
          onClick={() => refresh(filters)}
          className="px-4 py-2 bg-vitapro-light text-white rounded-lg shadow hover:bg-vitapro-blue transition"
        >
          Actualizar
        </button>
      </div>

      <FilterBar
        filters={filters}
        onChange={(next) => {
          setFilters(next);
          refresh(next);
        }}
        auditors={auditors}
        programmers={programmers}
      />

      {loading && <p className="text-sm text-slate-500">Cargando métricas...</p>}

      {metrics && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {kpis.map((kpi) => (
              <KpiCard key={kpi.title} {...kpi} />
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold text-vitapro-blue dark:text-white">Hallazgos por mes</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={metrics.igp?.porMes}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="periodo" stroke="#64748b" />
                    <YAxis stroke="#64748b" allowDecimals={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="total" stroke="#008ECC" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold text-vitapro-blue dark:text-white">Hallazgos por área</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={metrics.igp?.porArea}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="area" stroke="#64748b" />
                    <YAxis stroke="#64748b" allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="total" fill="#004D79" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold text-vitapro-blue dark:text-white">Estado de hallazgos</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={metrics.igp?.porEstado} dataKey="total" nameKey="estado" innerRadius={60} outerRadius={90}>
                      {metrics.igp?.porEstado.map((entry, index) => (
                        <Cell key={entry.estado} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold text-vitapro-blue dark:text-white">Reportes subestándar por tipo</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={metrics.reportes?.porTipo}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="tipo" stroke="#64748b" />
                    <YAxis stroke="#64748b" allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="total" fill="#008ECC" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default DashboardPage;
