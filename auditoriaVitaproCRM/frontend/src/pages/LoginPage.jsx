import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useState } from 'react';

function LoginPage() {
  const { register, handleSubmit } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const onSubmit = async (data) => {
    try {
      setError(null);
      await login(data);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Error al iniciar sesión');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-vitapro-blue to-vitapro-light">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 md:p-12">
        <h1 className="text-2xl font-semibold text-vitapro-blue text-center">Auditoría Vitapro CRM</h1>
        <p className="text-sm text-slate-500 text-center mt-2">Acceda con sus credenciales corporativas</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-5">
          <div>
            <label className="text-xs font-semibold text-slate-500">Correo electrónico</label>
            <input
              type="email"
              {...register('correo', { required: true })}
              placeholder="usuario@vitapro.com"
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-vitapro-light"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500">Contraseña</label>
            <input
              type="password"
              {...register('contrasena', { required: true })}
              placeholder="********"
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-vitapro-light"
            />
          </div>
          {error && <p className="text-sm text-status-red">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-vitapro-blue text-white font-semibold shadow-lg hover:bg-vitapro-light transition"
          >
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
