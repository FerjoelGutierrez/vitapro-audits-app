function DataTable({ columns, data, emptyMessage = 'Sin registros', actions }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800">
      <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
        <thead className="bg-vitapro-blue/90 text-white">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide">
                {column.label}
              </th>
            ))}
            {actions && <th className="px-4 py-3 text-xs font-semibold uppercase">Acciones</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
          {data.length === 0 && (
            <tr>
              <td className="px-4 py-6 text-center text-sm text-slate-500" colSpan={columns.length + (actions ? 1 : 0)}>
                {emptyMessage}
              </td>
            </tr>
          )}
          {data.map((item) => (
            <tr key={item.id || JSON.stringify(item)} className="hover:bg-vitapro-light/5">
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3 text-sm">
                  {column.render ? column.render(item) : item[column.key]}
                </td>
              ))}
              {actions && <td className="px-4 py-3 text-sm">{actions(item)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
