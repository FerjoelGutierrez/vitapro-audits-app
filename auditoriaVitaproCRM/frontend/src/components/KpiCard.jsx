function KpiCard({ title, value, description, trend, icon: Icon, tone = 'primary' }) {
  const colors = {
    primary: 'bg-white text-vitapro-blue dark:bg-slate-800 dark:text-white',
    success: 'bg-status-green/10 text-status-green',
    warning: 'bg-status-yellow/10 text-status-yellow',
    danger: 'bg-status-red/10 text-status-red'
  };

  return (
    <div className={`rounded-2xl p-5 shadow-sm border border-white/60 dark:border-slate-700 ${colors[tone] || colors.primary}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-300">{title}</p>
          <h3 className="text-2xl font-semibold mt-1">{value}</h3>
        </div>
        {Icon && <Icon className="h-8 w-8 text-vitapro-light" />}
      </div>
      {description && <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{description}</p>}
      {trend && <p className="mt-2 text-xs font-semibold text-vitapro-light">{trend}</p>}
    </div>
  );
}

export default KpiCard;
