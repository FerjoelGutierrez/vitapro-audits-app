import { useAuth } from '../context/AuthContext.jsx';

function ProfilePage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-vitapro-blue dark:text-white">Perfil del usuario</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Información general de su cuenta corporativa Vitapro.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Nombre completo</p>
            <p className="text-lg mt-1 text-slate-800 dark:text-slate-100">{user.nombre_completo || user.nombreCompleto}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Correo</p>
            <p className="text-lg mt-1 text-slate-800 dark:text-slate-100">{user.correo}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Rol</p>
            <p className="text-lg mt-1 text-vitapro-blue dark:text-vitapro-light">{user.rol}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">País asignado</p>
            <p className="text-lg mt-1 text-slate-800 dark:text-slate-100">{user.pais || 'No especificado'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
