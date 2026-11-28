import axios from 'axios';

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1/interactions';
const MODEL = 'gemini-4-hydrogen';
const API_KEY = (process.env.EXPO_PUBLIC_GEMINI_API_KEY || '').trim();

const SUGGEST_SCHEMA = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    tasks: {
      type: 'array',
      minItems: 3,
      maxItems: 4,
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

export async function suggestTasksWithGemini(goal) {
  if (!API_KEY) {
    return {
      source: 'demo',
      summary: `Mode démo pour « ${goal} » (ajoutez EXPO_PUBLIC_GEMINI_API_KEY dans .env).`,
      tasks: [
        { title: `Concevoir l'écran mobile pour : ${goal}`, category: 'Mobile' },
        { title: `Tester le stockage AsyncStorage pour : ${goal}`, category: 'Offline' },
        { title: `Préparer la démo Expo Go : ${goal}`, category: 'IA' },
      ],
    };
  }

  const response = await axios.post(
    GEMINI_URL,
    {
      model: MODEL,
      system_instruction: 'Découpe un objectif de hackathon en 3 tâches courtes en français.',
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

  const outputStep = response.data.steps.find((step) => step.type === 'model_output');
  const parsed = JSON.parse(outputStep.content[0].text);
  return { source: 'gemini', ...parsed };
}
