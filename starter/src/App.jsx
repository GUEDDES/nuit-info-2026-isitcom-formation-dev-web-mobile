import './App.css';

function App() {
  // TODO Étape 1 : Remplacer ce tableau vide par 3 tâches statiques et les afficher avec .map()
  // TODO Étape 2 : Remplacer const tasks par useState([]) et ajouter le formulaire
  // TODO Étape 3 : Utiliser les composants <TaskForm /> et <TaskItem />
  // TODO Étape 4 : Charger / sauvegarder dans localStorage (storage.js) + <OfflineBanner />
  // TODO Étape 5 : Ajouter <AiAssistant /> connecté à l'API Google Gemini

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Nuit de l&apos;Info 2026 — Tâches</h1>
        <p className="app-subtitle">
          Projet Starter prêt — Suivez le README étape par étape !
        </p>
      </header>

      <p className="empty-state">
        Ouvrez <code>src/App.jsx</code> pour commencer l&apos;Étape 1.
      </p>
    </div>
  );
}

export default App;
