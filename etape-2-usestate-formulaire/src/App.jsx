import { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Découvrir useState dans React', isCompleted: true, category: 'Web' },
    { id: 2, title: 'Créer un formulaire contrôlé', isCompleted: false, category: 'Web' },
  ]);
  const [newTitle, setNewTitle] = useState('');

  function handleAdd(e) {
    e.preventDefault();
    if (newTitle.trim() === '') return;

    const newTask = {
      id: Date.now(),
      title: newTitle.trim(),
      isCompleted: false,
      category: 'General',
    };

    setTasks([...tasks, newTask]);
    setNewTitle('');
  }

  function handleToggle(id) {
    const updatedList = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });
    setTasks(updatedList);
  }

  function handleDelete(id) {
    const rest = tasks.filter((task) => task.id !== id);
    setTasks(rest);
  }

  const completedCount = tasks.filter((task) => task.isCompleted).length;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Nuit de l&apos;Info 2026 — Tâches</h1>
        <p className="app-subtitle">Étape 2 : État local (useState) &amp; Formulaire</p>
      </header>

      <form onSubmit={handleAdd} className="task-form">
        <input
          type="text"
          className="task-input"
          placeholder="Nouvelle tâche..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Ajouter
        </button>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={`task-item ${task.isCompleted ? 'completed' : ''}`}>
            <label className="task-left">
              <input
                type="checkbox"
                checked={task.isCompleted}
                onChange={() => handleToggle(task.id)}
              />
              <span className="task-title">{task.title}</span>
            </label>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => handleDelete(task.id)}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>

      <div className="stats">
        <span>{completedCount} / {tasks.length} tâche(s) terminée(s)</span>
        <span>En mémoire RAM (perdue au F5)</span>
      </div>
    </div>
  );
}

export default App;
