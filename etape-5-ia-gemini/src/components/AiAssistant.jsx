import { useState } from 'react';
import { suggestTasksWithGemini, prioritizeTasksWithGemini } from '../gemini';

export function AiAssistant({ tasks, onAddTask, onPriorityResult, disabled }) {
  const [goal, setGoal] = useState('');
  const [aiResult, setAiResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingPrio, setLoadingPrio] = useState(false);
  const [error, setError] = useState('');

  async function handleSuggest(e) {
    e.preventDefault();
    if (goal.trim() === '') return;

    setLoading(true);
    setError('');
    try {
      const data = await suggestTasksWithGemini(goal.trim());
      setAiResult(data);
    } catch {
      setError("Impossible d'appeler Gemini. Vérifiez votre clé .env et Internet.");
    }
    setLoading(false);
  }

  async function handlePrioritize() {
    setLoadingPrio(true);
    setError('');
    try {
      const data = await prioritizeTasksWithGemini(tasks);
      onPriorityResult(data);
    } catch {
      setError("Impossible d'analyser les priorités avec Gemini.");
    }
    setLoadingPrio(false);
  }

  function handleAddSuggestion(item, index) {
    onAddTask(item.title, item.category);
    const remaining = aiResult.tasks.filter((_, i) => i !== index);
    setAiResult({ ...aiResult, tasks: remaining });
  }

  return (
    <section className="ai-panel">
      <div className="ai-head">
        <h2>Assistant IA Google Gemini</h2>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handlePrioritize}
          disabled={disabled || loadingPrio}
        >
          {loadingPrio ? 'Analyse...' : 'Recommander ma priorité'}
        </button>
      </div>

      <form onSubmit={handleSuggest} className="task-form" style={{ marginBottom: 0 }}>
        <input
          type="text"
          className="task-input"
          placeholder="Décrivez un objectif (ex: Déployer notre app)..."
          value={goal}
          disabled={disabled || loading}
          onChange={(e) => setGoal(e.target.value)}
        />
        <button
          type="submit"
          className="btn btn-ai"
          disabled={disabled || loading || goal.trim() === ''}
        >
          {loading ? 'Gemini...' : 'Découper avec Gemini'}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {aiResult && (
        <div>
          <p className="ai-summary">
            <strong>{aiResult.source === 'gemini' ? 'Gemini (gemini-4-hydrogen)' : 'Mode démo'} :</strong>{' '}
            {aiResult.summary}
          </p>

          {aiResult.tasks.length > 0 && (
            <ul className="ai-suggestions">
              {aiResult.tasks.map((item, index) => (
                <li key={index} className="ai-suggestion-item">
                  <span>
                    <strong>[{item.category}]</strong> {item.title}
                  </span>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                    onClick={() => handleAddSuggestion(item, index)}
                  >
                    + Ajouter
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
