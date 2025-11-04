import { Bars3Icon, MoonIcon, SunIcon } from '@heroicons/react/24/outline';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

function Topbar({ onOpenSidebar }) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-700">
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-2 rounded-lg bg-vitapro-blue text-white"
            onClick={onOpenSidebar}
            aria-label="Abrir menú"
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
          <div>
            <h2 className="text-lg font-semibold text-vitapro-blue dark:text-vitapro-light">
              Bienvenido, {user?.nombre_completo || user?.nombreCompleto || 'Usuario'}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Rol: {user?.rol}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-vitapro-light/10 text-vitapro-blue dark:text-vitapro-light"
            aria-label="Cambiar tema"
          >
            {theme === 'light' ? <MoonIcon className="h-5 w-5" /> : <SunIcon className="h-5 w-5" />}
          </button>
          <button
            onClick={logout}
            className="px-4 py-2 bg-vitapro-blue text-white rounded-lg shadow hover:bg-vitapro-light transition"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
