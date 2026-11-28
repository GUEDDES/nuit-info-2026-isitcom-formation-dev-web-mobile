// ============================================================================
// TODO Étape 3 : Composant formulaire d'ajout de tâche (TaskForm)
// ============================================================================
// Props attendues : { onAddTask }
// Objectifs :
// 1. Gérer deux états locaux : title ('') et category ('General')
// 2. À la soumission (handleSubmit), empêcher le rechargement (e.preventDefault())
// 3. Appeler onAddTask(title.trim(), category) puis vider title

export function TaskForm({ onAddTask }) {
  void onAddTask;
  return (
    <form className="task-form">
      <input type="text" className="task-input" placeholder="TODO : Compléter TaskForm.jsx" disabled />
      <button type="submit" className="btn btn-primary" disabled>
        Ajouter
      </button>
    </form>
  );
}
