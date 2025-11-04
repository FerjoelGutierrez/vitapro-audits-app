function FilterBar({ filters, onChange, auditors = [], programmers = [], countries = [], tipos = [] }) {
  const handleChange = (field) => (event) => {
    onChange({ ...filters, [field]: event.target.value || undefined });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
      <div>
        <label className="text-xs font-semibold text-slate-500">Año</label>
        <input
          type="number"
          value={filters.anio || ''}
          onChange={handleChange('anio')}
          className="mt-1 w-full rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
          placeholder="2025"
        />
      </div>
      <div>
        <label className="text-xs font-semibold text-slate-500">Mes</label>
        <input
          type="number"
          value={filters.mes || ''}
          onChange={handleChange('mes')}
          className="mt-1 w-full rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
          placeholder="1-12"
        />
      </div>
      <div>
        <label className="text-xs font-semibold text-slate-500">Día</label>
        <input
          type="number"
          value={filters.dia || ''}
          onChange={handleChange('dia')}
          className="mt-1 w-full rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
          placeholder="1-31"
        />
      </div>
      <div>
        <label className="text-xs font-semibold text-slate-500">Auditor</label>
        <select
          value={filters.auditorId || ''}
          onChange={handleChange('auditorId')}
          className="mt-1 w-full rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
        >
          <option value="">Todos</option>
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
          value={filters.programadorId || ''}
          onChange={handleChange('programadorId')}
          className="mt-1 w-full rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
        >
          <option value="">Todos</option>
          {programmers.map((programador) => (
            <option key={programador.id} value={programador.id}>
              {programador.nombre}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-xs font-semibold text-slate-500">País</label>
        <select
          value={filters.pais || ''}
          onChange={handleChange('pais')}
          className="mt-1 w-full rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
        >
          <option value="">Todos</option>
          {countries.map((pais) => (
            <option key={pais} value={pais}>
              {pais}
            </option>
          ))}
        </select>
      </div>
      {tipos.length > 0 && (
        <div>
          <label className="text-xs font-semibold text-slate-500">Tipo de hallazgo</label>
          <select
            value={filters.tipoHallazgo || ''}
            onChange={handleChange('tipoHallazgo')}
            className="mt-1 w-full rounded-lg border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm"
          >
            <option value="">Todos</option>
            {tipos.map((tipo) => (
              <option key={tipo} value={tipo}>
                {tipo}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}

export default FilterBar;
