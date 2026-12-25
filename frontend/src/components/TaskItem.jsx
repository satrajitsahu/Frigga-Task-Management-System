
import {
  CalendarDays,
  Pencil,
  Trash2,
  CheckCircle2,
} from "lucide-react";

function TaskItem({ task, onEdit, onDelete, onStatusChange }) {
  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "No due date";

  return (
    <article className="task-card">
      <div className="task-main">
        <div className="task-content">
          <h3>{task.title}</h3>
          <p>{task.description || "No description provided."}</p>
        </div>

        <div className="task-actions">
          <button
            className="icon-button"
            onClick={() => onEdit(task)}
            title="Edit task"
          >
            <Pencil size={17} />
          </button>

          <button
            className="icon-button delete-button"
            onClick={() => onDelete(task._id)}
            title="Delete task"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>

      <div className="task-meta">
        <span className={`priority-badge ${task.priority.toLowerCase()}`}>
          {task.priority} Priority
        </span>

        <span className="due-date">
          <CalendarDays size={15} />
          {formattedDate}
        </span>

        <label className="status-control">
          <CheckCircle2 size={15} />
          <select
            value={task.status}
            onChange={(e) => onStatusChange(task._id, e.target.value)}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </label>
      </div>
    </article>
  );
}

export default TaskItem;
