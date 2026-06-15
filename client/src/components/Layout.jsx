import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const navItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'Tasks', path: '/tasks' },
  { label: 'Profile', path: '/profile' },
];

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="w-full border-b border-slate-200 bg-white p-4 lg:w-72 lg:border-r lg:border-b-0">
          <div className="mb-8 flex items-center gap-3 px-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500 text-xl font-bold text-white">T</span>
            <div>
              <p className="text-lg font-semibold text-slate-900">Task Manager</p>
              <p className="text-sm text-slate-500">Organize your day</p>
            </div>
          </div>
          <nav className="space-y-2 px-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                  location.pathname === item.path
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">Signed in as</p>
            <p>{user?.name}</p>
            <button
              type="button"
              onClick={logout}
              className="mt-3 w-full rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </aside>

        <main className="flex-1 p-4 lg:p-8">
          <div className="mb-6 flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Welcome back</p>
              <h1 className="mt-2 text-2xl font-semibold text-slate-900">{location.pathname === '/' ? 'Dashboard' : 'Task Workspace'}</h1>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
              <p className="font-semibold">{user?.email}</p>
              <p className="text-slate-500">Member since {new Date(user?.createdAt || Date.now()).toLocaleDateString()}</p>
            </div>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
