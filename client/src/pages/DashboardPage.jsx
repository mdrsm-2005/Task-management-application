import { useEffect, useState } from 'react';
import Layout from '../components/Layout.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import taskService from '../services/taskService.js';
import toast from 'react-hot-toast';

const DashboardPage = () => {
  const [stats, setStats] = useState({ total: 0, pending: 0, completed: 0, highPriority: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        setLoading(true);
        const tasks = await taskService.getTasks();
        const total = tasks.length;
        const pending = tasks.filter((task) => task.status === 'Pending').length;
        const completed = tasks.filter((task) => task.status === 'Completed').length;
        const highPriority = tasks.filter((task) => task.priority === 'High').length;
        setStats({ total, pending, completed, highPriority });
      } catch (error) {
        toast.error(error?.response?.data?.message || 'Failed loading dashboard');
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <StatusBadge label="Total Tasks" value={loading ? '...' : stats.total} color="text-slate-900" />
          <StatusBadge label="Pending Tasks" value={loading ? '...' : stats.pending} color="text-amber-700" />
          <StatusBadge label="Completed Tasks" value={loading ? '...' : stats.completed} color="text-emerald-700" />
          <StatusBadge label="High Priority" value={loading ? '...' : stats.highPriority} color="text-red-700" />
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Quick Actions</h2>
          <p className="mt-2 text-slate-600">Use the Tasks page to manage your workflow, filter tasks, and mark priorities.</p>
        </div>
      </div>
    </Layout>
  );
};

export default DashboardPage;
