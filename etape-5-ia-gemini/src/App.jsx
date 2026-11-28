import { useState, useEffect } from 'react';
import { loadTasks, saveTasks } from './storage';
import { useOnlineStatus } from './useOnlineStatus';
import { OfflineBanner } from './components/OfflineBanner';
import { AiAssistant } from './components/AiAssistant';
import { TaskForm } from './components/TaskForm';
import { TaskItem } from './components/TaskItem';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(loadTasks());
  const [priority, setPriority] = useState(null);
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
        <h1>Nuit de l&apos;Info 2026 — Tâches + IA</h1>
        <p className="app-subtitle">Étape 5 : API Google Gemini (Axios) + Stockage local hors ligne</p>
      </header>

      <OfflineBanner isOnline={isOnline} />

      <AiAssistant
        tasks={tasks}
        onAddTask={handleAdd}
        onPriorityResult={setPriority}
        disabled={!isOnline}
      />

      {!isOnline && (
        <p className="app-subtitle" style={{ marginTop: '-10px', marginBottom: '14px' }}>
          Gemini nécessite Internet. Vos tâches restent 100 % modifiables hors ligne.
        </p>
      )}

      {priority && priority.reason && (
        <div className="status-online">
          <span>Priorité IA : {priority.reason}</span>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: '4px 10px', fontSize: '0.78rem' }}
            onClick={() => setPriority(null)}
          >
            Fermer
          </button>
        </div>
      )}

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
              isHighlighted={priority && priority.recommendedTaskId === task.id}
            />
          ))}
        </ul>
      )}

      <div className="stats">
        <span>{completedCount} / {tasks.length} tâche(s) terminée(s)</span>
        <span>Gemini IA + localStorage</span>
      </div>
    </div>
  );
}

export default App;
