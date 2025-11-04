import classNames from 'classnames';

const toneMap = {
  Hecho: 'bg-status-green/10 text-status-green',
  'En Proceso': 'bg-status-yellow/10 text-status-yellow',
  Pendiente: 'bg-status-red/10 text-status-red',
  Verde: 'bg-status-green/10 text-status-green',
  Amarillo: 'bg-status-yellow/10 text-status-yellow',
  Rojo: 'bg-status-red/10 text-status-red'
};

function StatusBadge({ label }) {
  return (
    <span
      className={classNames(
        'px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide',
        toneMap[label] || 'bg-vitapro-light/10 text-vitapro-light'
      )}
    >
      {label}
    </span>
  );
}

export default StatusBadge;
