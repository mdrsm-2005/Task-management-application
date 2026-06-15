import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import TaskCard from '../components/TaskCard.jsx';
import taskService from '../services/taskService.js';
import toast from 'react-hot-toast';

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [sort, setSort] = useState('dueDateAsc');

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await taskService.getTasks({ search, status, priority, sort });
      setTasks(data);
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [search, status, priority, sort]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await taskService.deleteTask(id);
      toast.success('Task deleted');
      fetchTasks();
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to delete task');
    }
  };

  const filteredTasks = useMemo(() => tasks, [tasks]);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Your Tasks</h2>
            <p className="mt-1 text-sm text-slate-500">Search, filter, sort and manage tasks.</p>
          </div>
          <Link
            to="/tasks/new"
            className="rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            New Task
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks"
            className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
          >
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
          >
            <option value="dueDateAsc">Due Date Ascending</option>
            <option value="dueDateDesc">Due Date Descending</option>
          </select>
        </div>

        <div className="space-y-4">
          {loading && <p className="text-slate-500">Loading tasks...</p>}
          {!loading && filteredTasks.length === 0 && <p className="text-slate-500">No tasks found.</p>}
          {filteredTasks.map((task) => (
            <TaskCard key={task._id} task={task} onDelete={handleDelete} />
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default TasksPage;
