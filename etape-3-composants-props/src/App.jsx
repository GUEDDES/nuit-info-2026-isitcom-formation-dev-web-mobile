import { useState } from 'react';
import { TaskForm } from './components/TaskForm';
import { TaskItem } from './components/TaskItem';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Isoler le formulaire dans TaskForm', isCompleted: true, category: 'Web' },
    { id: 2, title: 'Afficher chaque ligne avec TaskItem', isCompleted: false, category: 'Web' },
  ]);

  function handleAdd(title, category) {
    const newTask = {
      id: Date.now(),
      title,
      category,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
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
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Nuit de l&apos;Info 2026 — Tâches</h1>
        <p className="app-subtitle">Étape 3 : Composants réutilisables &amp; Props</p>
      </header>

      <TaskForm onAddTask={handleAdd} />

      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
