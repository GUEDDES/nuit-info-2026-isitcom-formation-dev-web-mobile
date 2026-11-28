import './App.css';

function App() {
  const tasks = [
    { id: 1, title: 'Projet React + Vite', isCompleted: true, category: 'Web' },
    { id: 2, title: 'Sauver dans localStorage', isCompleted: false, category: 'Offline' },
    { id: 3, title: 'Brancher API Gemini', isCompleted: false, category: 'IA' },
  ];

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Nuit de l&apos;Info 2026 — Tâches</h1>
        <p className="app-subtitle">Étape 1 : Interface statique React &amp; Vite</p>
      </header>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={`task-item ${task.isCompleted ? 'completed' : ''}`}>
            <span className="task-title">{task.title}</span>
            <span className="badge">{task.category}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
