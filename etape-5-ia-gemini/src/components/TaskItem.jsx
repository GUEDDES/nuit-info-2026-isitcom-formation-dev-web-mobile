export function TaskItem({ task, onToggle, onDelete, isHighlighted = false }) {
  let css = 'task-item';
  if (task.isCompleted) css += ' completed';
  if (isHighlighted) css += ' highlighted';

  return (
    <li className={css}>
      <label className="task-left">
        <input
          type="checkbox"
          checked={task.isCompleted}
          onChange={() => onToggle(task.id)}
        />
        <span className="task-title">{task.title}</span>
      </label>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {task.category && <span className="badge">{task.category}</span>}
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onDelete(task.id)}
        >
          Supprimer
        </button>
      </div>
    </li>
  );
}
