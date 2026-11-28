import axios from 'axios';

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1/interactions';
const MODEL = 'gemini-4-hydrogen';
const API_KEY = (import.meta.env.VITE_GEMINI_API_KEY || '').trim();

const SUGGEST_SCHEMA = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    tasks: {
      type: 'array',
      minItems: 3,
      maxItems: 5,
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          category: { type: 'string' },
        },
        required: ['title', 'category'],
      },
    },
  },
  required: ['summary', 'tasks'],
};

const PRIORITY_SCHEMA = {
  type: 'object',
  properties: {
    recommendedTaskId: { type: 'number' },
    reason: { type: 'string' },
  },
  required: ['recommendedTaskId', 'reason'],
};

function extractJsonOutput(responseData) {
  const outputStep = responseData.steps.find((step) => step.type === 'model_output');
  const text = outputStep.content[0].text;
  return JSON.parse(text);
}

export async function suggestTasksWithGemini(goal) {
  // Mode démo automatique si la clé .env n'est pas encore configurée
  if (!API_KEY) {
    return {
      source: 'demo',
      summary: `Plan de démonstration pour « ${goal} » (ajoutez VITE_GEMINI_API_KEY dans .env pour activer Gemini en direct).`,
      tasks: [
        { title: `Finaliser la maquette d'écran pour : ${goal}`, category: 'Web' },
        { title: `Vérifier le stockage local hors ligne pour : ${goal}`, category: 'Offline' },
        { title: `Préparer la démonstration devant le jury : ${goal}`, category: 'IA' },
      ],
    };
  }

  const response = await axios.post(
    GEMINI_URL,
    {
      model: MODEL,
      system_instruction:
        'Tu es un coach de hackathon. Découpe un objectif en 3 à 4 tâches courtes et concrètes en français.',
      input: `Objectif : ${goal}`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: SUGGEST_SCHEMA,
      },
    },
    {
      headers: {
        'x-goog-api-key': API_KEY,
        'Content-Type': 'application/json',
      },
    }
  );

  const parsed = extractJsonOutput(response.data);
  return { source: 'gemini', ...parsed };
}

export async function prioritizeTasksWithGemini(tasks) {
  const pending = tasks.filter((task) => !task.isCompleted);
  if (pending.length === 0) {
    return { recommendedTaskId: null, reason: 'Toutes les tâches sont déjà terminées !' };
  }

  if (!API_KEY) {
    return {
      recommendedTaskId: pending[0].id,
      reason: `Mode démo : commencez par « ${pending[0].title} » pour sécuriser votre démo.`,
    };
  }

  const response = await axios.post(
    GEMINI_URL,
    {
      model: MODEL,
      system_instruction:
        'Choisis la tâche la plus urgente à faire en premier et explique pourquoi en une phrase en français.',
      input: `Voici les tâches restantes : ${JSON.stringify(pending)}`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: PRIORITY_SCHEMA,
      },
    },
    {
      headers: {
        'x-goog-api-key': API_KEY,
        'Content-Type': 'application/json',
      },
    }
  );

  return extractJsonOutput(response.data);
}
