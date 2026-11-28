import { useState, useEffect } from 'react';
import { loadTasks, saveTasks } from './storage';
import { useOnlineStatus } from './useOnlineStatus';
import { OfflineBanner } from './components/OfflineBanner';
import { TaskForm } from './components/TaskForm';
import { TaskItem } from './components/TaskItem';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(loadTasks());
  const isOnline = useOnlineStatus();

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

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

  const completedCount = tasks.filter((task) => task.isCompleted).length;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Nuit de l&apos;Info 2026 — Tâches Hors Ligne</h1>
        <p className="app-subtitle">Étape 4 : Stockage local (localStorage) &amp; détection réseau</p>
      </header>

      <OfflineBanner isOnline={isOnline} />
      <TaskForm onAddTask={handleAdd} />

      {tasks.length === 0 ? (
        <p className="empty-state">Aucune tâche pour le moment.</p>
      ) : (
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
      )}

      <div className="stats">
        <span>{completedCount} / {tasks.length} tâche(s) terminée(s)</span>
        <span>Persistance : localStorage</span>
      </div>
    </div>
  );
}

export default App;
