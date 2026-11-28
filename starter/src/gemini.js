// ============================================================================
// TODO Étape 5 : Appeler l'API Google Gemini avec Axios
// ============================================================================
// Endpoint : POST https://generativelanguage.googleapis.com/v1/interactions
// Header   : 'x-goog-api-key': import.meta.env.VITE_GEMINI_API_KEY
// Modèle   : 'gemini-4-hydrogen'

import axios from 'axios';

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1/interactions';

export async function suggestTasksWithGemini(goal) {
  // TODO : Utiliser axios.post(GEMINI_URL, { model, input, response_format }, { headers })
  void axios;
  void GEMINI_URL;
  return {
    source: 'todo',
    summary: `À implémenter dans src/gemini.js pour : ${goal}`,
    tasks: [],
  };
}

export async function prioritizeTasksWithGemini(tasks) {
  // TODO : Envoyer les tâches restantes à Gemini pour obtenir { recommendedTaskId, reason }
  void tasks;
  return { recommendedTaskId: null, reason: '' };
}
