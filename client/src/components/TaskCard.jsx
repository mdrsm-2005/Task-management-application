import { Link } from 'react-router-dom';

const statusClasses = {
  Pending: 'bg-amber-100 text-amber-800',
  'In Progress': 'bg-sky-100 text-sky-800',
  Completed: 'bg-emerald-100 text-emerald-800',
};

const priorityClasses = {
  Low: 'bg-slate-100 text-slate-800',
  Medium: 'bg-orange-100 text-orange-800',
  High: 'bg-red-100 text-red-800',
};

const TaskCard = ({ task, onDelete }) => {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{task.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{task.description || 'No description provided.'}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[task.status]}`}>
            {task.status}
          </span>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityClasses[task.priority]}`}>
            {task.priority}
          </span>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}</p>
        <div className="flex flex-wrap gap-2">
          <Link
            to={`/tasks/${task._id}`}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDelete(task._id)}
            className="rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default TaskCard;
