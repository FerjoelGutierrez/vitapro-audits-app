import { NavLink } from 'react-router-dom';
import {
  ChartBarSquareIcon,
  UserGroupIcon,
  ClipboardDocumentCheckIcon,
  ShieldExclamationIcon,
  ClockIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';
import classNames from 'classnames';

const navigation = [
  { name: 'Dashboard', to: '/', icon: ChartBarSquareIcon },
  { name: 'Auditores', to: '/auditores', icon: UserGroupIcon },
  { name: 'IGP', to: '/igp', icon: ClipboardDocumentCheckIcon },
  { name: 'Actos Subestándar', to: '/subestandar', icon: ShieldExclamationIcon },
  { name: 'Histórico', to: '/historico', icon: ClockIcon },
  { name: 'Configuración', to: '/configuracion', icon: Cog6ToothIcon, role: 'Administrador' }
];

function Sidebar({ collapsed = false, onClose, role }) {
  return (
    <aside
      className={classNames(
        'bg-vitapro-blue text-white w-72 shrink-0 flex flex-col shadow-xl transition-transform duration-300',
        collapsed ? '-translate-x-full md:translate-x-0' : 'translate-x-0'
      )}
    >
      <div className="px-6 py-6 border-b border-white/10 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Auditoría Vitapro</h1>
          <p className="text-sm text-white/70">CRM de cumplimiento</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden text-white hover:text-vitapro-light"
            aria-label="Cerrar menú"
          >
            ×
          </button>
        )}
      </div>
      <nav className="flex-1 overflow-y-auto py-6">
        <ul className="space-y-1">
          {navigation
            .filter((item) => !item.role || item.role === role)
            .map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    classNames(
                      'flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-white/15 text-white'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    )
                  }
                  end={item.to === '/'}
                  onClick={onClose}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </NavLink>
              </li>
            ))}
        </ul>
      </nav>
      <div className="px-6 py-4 text-xs text-white/60 border-t border-white/10">
        © {new Date().getFullYear()} Vitapro CRM
      </div>
    </aside>
  );
}

export default Sidebar;
