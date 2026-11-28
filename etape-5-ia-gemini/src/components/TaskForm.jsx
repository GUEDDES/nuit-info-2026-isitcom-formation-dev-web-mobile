import { useState } from 'react';

export function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('General');

  function handleSubmit(e) {
    e.preventDefault();
    if (title.trim() === '') return;
    onAddTask(title.trim(), category);
    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        className="task-input"
        placeholder="Nouvelle tâche..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select
        className="task-input"
        style={{ maxWidth: '140px' }}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="General">General</option>
        <option value="Web">Web</option>
        <option value="Offline">Offline</option>
        <option value="IA">IA</option>
      </select>
      <button type="submit" className="btn btn-primary">
        Ajouter
      </button>
    </form>
  );
}
