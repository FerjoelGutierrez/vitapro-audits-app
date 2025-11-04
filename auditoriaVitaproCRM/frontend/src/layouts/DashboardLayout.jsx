import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import { useAuth } from '../context/AuthContext.jsx';

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex bg-vitapro-gray/40 dark:bg-slate-900">
      <div className="hidden md:flex">
        <Sidebar role={user?.rol} />
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-30 flex md:hidden">
          <div className="flex-1 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <Sidebar collapsed={false} onClose={() => setSidebarOpen(false)} role={user?.rol} />
        </div>
      )}

      <div className="flex-1 flex flex-col">
        <Topbar onOpenSidebar={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
