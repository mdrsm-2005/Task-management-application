import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import taskService from '../services/taskService.js';
import toast from 'react-hot-toast';

const TaskFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState({
    title: '',
    description: '',
    status: 'Pending',
    priority: 'Medium',
    dueDate: '',
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    const loadTask = async () => {
      try {
        setLoading(true);
        const data = await taskService.getTask(id);
        setTask({
          title: data.title,
          description: data.description || '',
          status: data.status,
          priority: data.priority,
          dueDate: data.dueDate ? new Date(data.dueDate).toISOString().slice(0, 10) : '',
        });
      } catch (error) {
        toast.error(error?.response?.data?.message || 'Failed to load task');
      } finally {
        setLoading(false);
      }
    };
    loadTask();
  }, [id]);

  const handleChange = (field, value) => {
    setTask((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!task.title) {
      toast.error('Title is required');
      return;
    }

    try {
      setSaving(true);
      if (id) {
        await taskService.updateTask(id, task);
        toast.success('Task updated successfully');
      } else {
        await taskService.createTask(task);
        toast.success('Task created successfully');
      }
      navigate('/tasks');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to save task');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Layout>
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">{id ? 'Edit Task' : 'Create Task'}</h2>
          <p className="mt-2 text-sm text-slate-500">Fill in the task details and save.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6 rounded-3xl bg-white p-6 shadow-sm">
          {loading ? (
            <p className="text-slate-500">Loading task...</p>
          ) : (
            <>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Title</span>
                <input
                  value={task.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Description</span>
                <textarea
                  value={task.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  rows="4"
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                />
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Status</span>
                  <select
                    value={task.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Priority</span>
                  <select
                    value={task.priority}
                    onChange={(e) => handleChange('priority', e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Due Date</span>
                <input
                  type="date"
                  value={task.dueDate}
                  onChange={(e) => handleChange('dueDate', e.target.value)}
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                />
              </label>
              <button
                type="submit"
                className="rounded-3xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
                disabled={saving}
              >
                {saving ? 'Saving...' : id ? 'Update Task' : 'Create Task'}
              </button>
            </>
          )}
        </form>
      </div>
    </Layout>
  );
};

export default TaskFormPage;
