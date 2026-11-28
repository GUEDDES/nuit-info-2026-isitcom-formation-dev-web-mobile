// ============================================================================
// TODO Étape 3 : Composant d'affichage d'une tâche (TaskItem)
// ============================================================================
// Props attendues : { task, onToggle, onDelete, isHighlighted = false }
// Classes CSS déjà prêtes dans App.css :
//   .task-item, .completed, .highlighted, .task-left, .task-title, .badge, .btn-danger

export function TaskItem({ task, onToggle, onDelete, isHighlighted = false }) {
  void onToggle;
  void onDelete;
  void isHighlighted;
  return (
    <li className="task-item">
      <span className="task-title">{task.title}</span>
    </li>
  );
}
