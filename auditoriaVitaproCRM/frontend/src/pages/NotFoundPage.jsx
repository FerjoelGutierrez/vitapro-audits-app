import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="text-center py-24">
      <h1 className="text-4xl font-bold text-vitapro-blue dark:text-white">404</h1>
      <p className="mt-4 text-slate-500 dark:text-slate-400">La sección que busca no existe o ha sido movida.</p>
      <Link to="/" className="inline-block mt-6 px-4 py-2 rounded-lg bg-vitapro-blue text-white">
        Volver al panel
      </Link>
    </div>
  );
}

export default NotFoundPage;
