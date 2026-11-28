# Formation Développement Web, Hors Ligne, IA Gemini & Mobile — Nuit de l'Info 2026

> **ISITCOM Sousse** — Dr. Abdelweheb Gueddes  
> Atelier pratique **100 % Frontend & Mobile (sans backend à installer)** : React + Vite, Stockage local & Mode Hors Ligne (`localStorage`), API **Google Gemini** avec **Axios**, et Application Mobile **React Native + Expo Go** (`AsyncStorage`).

📄 **Support de présentation (PDF)** : [`Formation_Nuit_Info_2026.pdf`](./Formation_Nuit_Info_2026.pdf)

---

## 📁 Organisation du dépôt

| Dossier / Fichier | Rôle |
| --- | --- |
| [`Formation_Nuit_Info_2026.pdf`](./Formation_Nuit_Info_2026.pdf) | Diapositives complètes de la formation (17 slides pas à pas) |
| [`starter/`](./starter/) | **Projet de départ à compléter en direct** : CSS complet (`index.css`, `App.css`) + arborescence + fichiers squelettes avec `// TODO` |
| [`etape-1-ui-statique/`](./etape-1-ui-statique/) | Correction Étape 1 : Interface statique React + Vite (`.map()` et `key`) |
| [`etape-2-usestate-formulaire/`](./etape-2-usestate-formulaire/) | Correction Étape 2 : État local (`useState`) et formulaire contrôlé |
| [`etape-3-composants-props/`](./etape-3-composants-props/) | Correction Étape 3 : Composants réutilisables (`TaskForm`, `TaskItem`) & Props |
| [`etape-4-offline-localstorage/`](./etape-4-offline-localstorage/) | Correction Étape 4 : Stockage local (`localStorage`) & détection hors ligne |
| [`etape-5-ia-gemini/`](./etape-5-ia-gemini/) | Correction Étape 5 : Assistant IA Google Gemini (Axios) + Mode Hors Ligne |
| [`etape-6-react-native/`](./etape-6-react-native/) | Correction Étape 6 : Application Mobile Expo (`AsyncStorage` + API Gemini) |

> **Astuce atelier** : Travaillez dans le dossier `starter/` de l'Étape 1 à l'Étape 5. En cas de blocage en salle, basculez directement dans le dossier `etape-X-.../` correspondant pour reprendre immédiatement avec une base propre.

---

## ✅ Prérequis

1. **Node.js 18+** (`node -v`) et **npm** (`npm -v`)
2. **VS Code** (ou votre éditeur préféré)
3. **Postman** (pour tester rapidement l'API Google Gemini à l'Étape 5)
4. Une clé API gratuite **Google AI Studio** : [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey) *(un mode démo intégré fonctionne même sans clé)*
5. L'application **Expo Go** sur votre smartphone (Android / iOS) pour l'Étape 6

---

## 🚀 Démarrage avec le projet `starter/` (Recommandé)

Le dossier `starter/` contient déjà la configuration Vite + React + Axios, **tout le CSS final** (`src/index.css` et `src/App.css`) et les fichiers vides annotés `// TODO` prêts à être remplis :

```text
starter/
├── .env.example
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── index.css                  # CSS complet fourni
    ├── App.css                    # CSS complet fourni (étapes 1 à 5)
    ├── App.jsx                    # À compléter (Étapes 1 → 5)
    ├── storage.js                 # À compléter (Étape 4)
    ├── useOnlineStatus.js         # À compléter (Étape 4)
    ├── gemini.js                  # À compléter (Étape 5)
    └── components/
        ├── TaskForm.jsx           # À compléter (Étape 3)
        ├── TaskItem.jsx           # À compléter (Étape 3)
        ├── OfflineBanner.jsx      # À compléter (Étape 4)
        └── AiAssistant.jsx        # À compléter (Étape 5)
```

### Commandes de lancement du `starter/`

```bash
git clone https://github.com/GUEDDES/nuit-info-2026-isitcom-formation-dev-web-mobile.git
cd nuit-info-2026-isitcom-formation-dev-web-mobile/starter
npm install
npm run dev
```

Ouvrez ensuite **`http://localhost:5173`** dans votre navigateur.

<details>
<summary>Alternative : créer le projet Vite depuis zéro (sans utiliser <code>starter/</code>)</summary>

```bash
npm create vite@latest mon-projet-nuit-info -- --template react
cd mon-projet-nuit-info
npm install
npm install axios
npm run dev
```

Puis copiez `starter/src/index.css` et `starter/src/App.css` dans votre dossier `src/` pour récupérer le design complet.

</details>

---

## 🧩 Étape 1 — Interface statique avec React & Vite

**Dossier correction** : [`etape-1-ui-statique/`](./etape-1-ui-statique/)

### Commandes
- Si vous codez dans **`starter/`**, laissez `npm run dev` ouvert et modifiez `starter/src/App.jsx`.
- Pour lancer directement la version corrigée :
```bash
cd etape-1-ui-statique
npm install
npm run dev
```

### Code à insérer dans `src/App.jsx`

```jsx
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
```

**Résultat vérifié** : 3 tâches stylisées s'affichent sur `http://localhost:5173` avec leurs badges (`Web`, `Offline`, `IA`) et la première ligne barrée.

---

## ✍️ Étape 2 — État local (`useState`) & Formulaire

**Dossier correction** : [`etape-2-usestate-formulaire/`](./etape-2-usestate-formulaire/)

### Commandes
- Continuez dans `starter/` ou lancez la correction :
```bash
cd etape-2-usestate-formulaire
npm install
npm run dev
```

### Code à insérer dans `src/App.jsx`

```jsx
import { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Découvrir useState dans React', isCompleted: true, category: 'Web' },
    { id: 2, title: 'Créer un formulaire contrôlé', isCompleted: false, category: 'Web' },
  ]);
  const [newTitle, setNewTitle] = useState('');

  function handleAdd(e) {
    e.preventDefault();
    if (newTitle.trim() === '') return;

    const newTask = {
      id: Date.now(),
      title: newTitle.trim(),
      isCompleted: false,
      category: 'General',
    };

    setTasks([...tasks, newTask]);
    setNewTitle('');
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
    const rest = tasks.filter((task) => task.id !== id);
    setTasks(rest);
  }

  const completedCount = tasks.filter((task) => task.isCompleted).length;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Nuit de l&apos;Info 2026 — Tâches</h1>
        <p className="app-subtitle">Étape 2 : État local (useState) &amp; Formulaire</p>
      </header>

      <form onSubmit={handleAdd} className="task-form">
        <input
          type="text"
          className="task-input"
          placeholder="Nouvelle tâche..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Ajouter
        </button>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={`task-item ${task.isCompleted ? 'completed' : ''}`}>
            <label className="task-left">
              <input
                type="checkbox"
                checked={task.isCompleted}
                onChange={() => handleToggle(task.id)}
              />
              <span className="task-title">{task.title}</span>
            </label>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => handleDelete(task.id)}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>

      <div className="stats">
        <span>{completedCount} / {tasks.length} tâche(s) terminée(s)</span>
        <span>En mémoire RAM (perdue au F5)</span>
      </div>
    </div>
  );
}

export default App;
```

**Test rapide** : Ajoutez une tâche, cochez-la, puis appuyez sur `F5` — elle disparaît car `useState` vit uniquement en RAM. Nous allons résoudre cela à l'Étape 4 !

---

## 🧱 Étape 3 — Composants réutilisables & Props

**Dossier correction** : [`etape-3-composants-props/`](./etape-3-composants-props/)

### Commandes
- Continuez dans `starter/` ou lancez la correction :
```bash
cd etape-3-composants-props
npm install
npm run dev
```

### 1. Code à insérer dans `src/components/TaskForm.jsx`

```jsx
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
```

### 2. Code à insérer dans `src/components/TaskItem.jsx`

```jsx
export function TaskItem({ task, onToggle, onDelete, isHighlighted = false }) {
  let css = 'task-item';
  if (task.isCompleted) css += ' completed';
  if (isHighlighted) css += ' highlighted';

  return (
    <li className={css}>
      <label className="task-left">
        <input
          type="checkbox"
          checked={task.isCompleted}
          onChange={() => onToggle(task.id)}
        />
        <span className="task-title">{task.title}</span>
      </label>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {task.category && <span className="badge">{task.category}</span>}
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onDelete(task.id)}
        >
          Supprimer
        </button>
      </div>
    </li>
  );
}
```

### 3. Code à insérer dans `src/App.jsx`

```jsx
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
```

---

## 💾 Étape 4 — Stockage Local (`localStorage`) & Mode Hors Ligne

**Dossier correction** : [`etape-4-offline-localstorage/`](./etape-4-offline-localstorage/)

### Commandes
- Continuez dans `starter/` ou lancez la correction :
```bash
cd etape-4-offline-localstorage
npm install
npm run dev
```

### 1. Code à insérer dans `src/storage.js`

```javascript
const STORAGE_KEY = 'nuit_info_tasks';

const DEFAULT_TASKS = [
  { id: 1, title: "Créer l'interface React + Vite", isCompleted: true, category: 'Web' },
  { id: 2, title: 'Ajouter une tâche sans Wi-Fi puis recharger (F5)', isCompleted: false, category: 'Offline' },
];

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_TASKS;
    return JSON.parse(raw);
  } catch {
    return DEFAULT_TASKS;
  }
}

export function saveTasks(tasks) {
  const text = JSON.stringify(tasks);
  localStorage.setItem(STORAGE_KEY, text);
}
```

### 2. Code à insérer dans `src/useOnlineStatus.js`

```javascript
import { useState, useEffect } from 'react';

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    function goOnline() {
      setIsOnline(true);
    }
    function goOffline() {
      setIsOnline(false);
    }

    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);

    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  return isOnline;
}
```

### 3. Code à insérer dans `src/components/OfflineBanner.jsx`

```jsx
export function OfflineBanner({ isOnline }) {
  if (isOnline) {
    return (
      <div className="status-online">
        <span>En ligne — Données sauvegardées automatiquement dans localStorage</span>
      </div>
    );
  }

  return (
    <div className="status-offline">
      Mode Hors Ligne actif — Toutes vos tâches restent accessibles et sauvegardées dans localStorage !
    </div>
  );
}
```

### 4. Code à insérer dans `src/App.jsx`

```jsx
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
```

### 🧪 Test Hors Ligne (Chrome DevTools)
1. Appuyez sur `F12` → onglet **Network** → changez *No throttling* en **Offline**.
2. Le bandeau passe instantanément en ambre : **Mode Hors Ligne actif**.
3. Ajoutez une tâche, cochez-en une autre, puis appuyez sur **`F5`** : **toutes vos données sont conservées !**
4. Ouvrez **Application → Local Storage → `http://localhost:5173`** pour observer la clé `nuit_info_tasks`.

---

## ✨ Étape 5 — Consommer l'API IA Google Gemini avec Axios

**Dossier correction** : [`etape-5-ia-gemini/`](./etape-5-ia-gemini/)

### Commandes (configuration de la clé API Gemini)

```bash
# Si vous êtes dans starter/ (axios est déjà installé dans package.json) :
# Sinon exécutez d'abord : npm install axios

# macOS / Linux / Git Bash :
cp .env.example .env

# Windows (CMD / PowerShell) :
copy .env.example .env
```

Ouvrez le fichier `.env` et collez votre clé gratuite récupérée sur [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey) :

```env
VITE_GEMINI_API_KEY=votre_cle_api_google_ai_studio
```

Puis redémarrez Vite (`Ctrl + C` puis `npm run dev`).
> **Note** : Si vous laissez `.env` vide, un **mode démo** intégré répond automatiquement pour que personne ne soit bloqué en salle.

Pour lancer directement la version corrigée :
```bash
cd etape-5-ia-gemini
npm install
cp .env.example .env
npm run dev
```

### 🧪 Tester l'API Google Gemini avec Postman (avant de coder)
1. Créez une nouvelle requête **POST** vers :
   ```text
   https://generativelanguage.googleapis.com/v1/interactions
   ```
2. Dans l'onglet **Headers**, ajoutez :
   - `x-goog-api-key` : `VOTRE_CLE_GEMINI`
   - `Content-Type` : `application/json`
3. Dans l'onglet **Body → raw → JSON**, collez :
   ```json
   {
     "model": "gemini-4-hydrogen",
     "input": "Donne 3 tâches courtes pour préparer la Nuit de l Info"
   }
   ```
4. Cliquez sur **Send** → statut **200 OK** et réponse JSON générée par Gemini dans `steps` (`type: "model_output"`).

### 1. Code à insérer dans `src/gemini.js`

```javascript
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
```

### 2. Code à insérer dans `src/components/AiAssistant.jsx`

```jsx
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
```

### 3. Code à insérer dans `src/App.jsx`

```jsx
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
```

---

## 📱 Étape 6 — Application Mobile Expo (`AsyncStorage` + API Gemini)

**Dossier correction** : [`etape-6-react-native/`](./etape-6-react-native/)

### Commandes (lancer le projet mobile prêt à l'emploi)

```bash
cd etape-6-react-native
npm install
cp .env.example .env    # sous Windows CMD/PowerShell : copy .env.example .env
# (Optionnel) Ajoutez EXPO_PUBLIC_GEMINI_API_KEY=votre_cle dans .env
npx expo start --tunnel
```

Scannez le QR Code avec l'application **Expo Go** sur votre smartphone.

<details>
<summary>Alternative : créer le projet Expo depuis zéro</summary>

```bash
npx create-expo-app@latest mon-app-mobile --template blank
cd mon-app-mobile
npx expo install @react-native-async-storage/async-storage
npm install axios
npx expo start --tunnel
```

</details>

### 1. Code à insérer dans `storage.js` (`AsyncStorage`)

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'nuit_info_2026_mobile_tasks';

const DEFAULT_TASKS = [
  { id: 1, title: "Créer l'interface React Native", isCompleted: true, category: 'Mobile' },
  { id: 2, title: "Appeler l'API Gemini avec Axios", isCompleted: false, category: 'IA' },
  { id: 3, title: 'Tester AsyncStorage en Mode Avion', isCompleted: false, category: 'Offline' },
];

export async function loadTasks() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_TASKS;
    return JSON.parse(raw);
  } catch {
    return DEFAULT_TASKS;
  }
}

export async function saveTasks(tasks) {
  const text = JSON.stringify(tasks);
  await AsyncStorage.setItem(STORAGE_KEY, text);
}
```

### 2. Code à insérer dans `gemini.js` (Axios + Gemini)

```javascript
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
```

### 3. Code à insérer dans `App.js`

<details open>
<summary>Voir le code complet de <code>etape-6-react-native/App.js</code></summary>

```jsx
import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  SafeAreaView,
} from 'react-native';
import { loadTasks, saveTasks } from './storage';
import { suggestTasksWithGemini } from './gemini';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [goal, setGoal] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState([]);

  useEffect(() => {
    async function init() {
      const saved = await loadTasks();
      setTasks(saved);
      setLoading(false);
    }
    init();
  }, []);

  function updateTasks(nextTasks) {
    setTasks(nextTasks);
    saveTasks(nextTasks);
  }

  function handleAdd(text = title, category = 'Mobile') {
    const clean = text.trim();
    if (clean === '') return;

    const newTask = {
      id: Date.now(),
      title: clean,
      category,
      isCompleted: false,
    };

    updateTasks([...tasks, newTask]);
    if (text === title) setTitle('');
  }

  function handleToggle(id) {
    const nextTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });
    updateTasks(nextTasks);
  }

  function handleDelete(id) {
    const rest = tasks.filter((task) => task.id !== id);
    updateTasks(rest);
  }

  async function handleAskGemini() {
    if (goal.trim() === '') return;

    setAiLoading(true);
    try {
      const data = await suggestTasksWithGemini(goal.trim());
      setAiSuggestions(data.tasks || []);
    } catch {
      Alert.alert(
        'Gemini indisponible',
        'Vérifiez votre connexion Internet et votre clé EXPO_PUBLIC_GEMINI_API_KEY.'
      );
    }
    setAiLoading(false);
  }

  function renderTask({ item }) {
    return (
      <View style={[styles.taskItem, item.isCompleted && styles.taskCompleted]}>
        <TouchableOpacity
          style={styles.taskLeft}
          onPress={() => handleToggle(item.id)}
          activeOpacity={0.7}
        >
          <View style={[styles.checkbox, item.isCompleted && styles.checkboxDone]}>
            {item.isCompleted && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.taskText, item.isCompleted && styles.taskTextDone]}>
              {item.title}
            </Text>
            <Text style={styles.category}>{item.category}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(item.id)}>
          <Text style={styles.deleteBtnText}>Suppr.</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1b365d" />
        <Text style={styles.loadingText}>Chargement AsyncStorage...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.title}>Nuit de l&apos;Info 2026 — Mobile</Text>
        <Text style={styles.subtitle}>Expo React Native • Gemini AI • AsyncStorage</Text>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          Stockage local AsyncStorage actif — fonctionne en Mode Avion !
        </Text>
      </View>

      <View style={styles.aiBox}>
        <Text style={styles.aiTitle}>Assistant IA Google Gemini</Text>
        <View style={styles.row}>
          <TextInput
            style={styles.input}
            placeholder="Objectif à découper..."
            value={goal}
            onChangeText={setGoal}
          />
          <TouchableOpacity
            style={styles.aiBtn}
            onPress={handleAskGemini}
            disabled={aiLoading}
          >
            <Text style={styles.btnText}>{aiLoading ? '...' : 'Gemini'}</Text>
          </TouchableOpacity>
        </View>

        {aiSuggestions.map((item, idx) => (
          <View key={idx} style={styles.suggestionRow}>
            <Text style={styles.suggestionText} numberOfLines={2}>
              [{item.category}] {item.title}
            </Text>
            <TouchableOpacity
              style={styles.addSmallBtn}
              onPress={() => {
                handleAdd(item.title, item.category);
                setAiSuggestions(aiSuggestions.filter((_, i) => i !== idx));
              }}
            >
              <Text style={styles.btnText}>+ Ajouter</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.formRow}>
        <TextInput
          style={styles.input}
          placeholder="Nouvelle tâche..."
          value={title}
          onChangeText={setTitle}
          onSubmitEditing={() => handleAdd()}
        />
        <TouchableOpacity style={styles.primaryBtn} onPress={() => handleAdd()}>
          <Text style={styles.btnText}>Ajouter</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        renderItem={renderTask}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.emptyText}>Aucune tâche enregistrée.</Text>}
      />

      <Text style={styles.footer}>
        {tasks.filter((t) => !t.isCompleted).length} tâche(s) restante(s) • AsyncStorage
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f1f5f9' },
  loadingText: { marginTop: 10, color: '#475569' },
  header: { backgroundColor: '#1b365d', padding: 18, paddingTop: 42 },
  title: { fontSize: 20, fontWeight: '700', color: '#ffffff' },
  subtitle: { fontSize: 12, color: '#cbd5e1', marginTop: 4 },
  banner: { backgroundColor: '#fef3c7', paddingHorizontal: 14, paddingVertical: 9 },
  bannerText: { color: '#92400e', fontSize: 12, fontWeight: '600' },
  aiBox: {
    margin: 14,
    marginBottom: 8,
    padding: 12,
    backgroundColor: '#f5f3ff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd6fe',
  },
  aiTitle: { fontSize: 13, fontWeight: '700', color: '#4c1d95', marginBottom: 8 },
  row: { flexDirection: 'row', gap: 8 },
  formRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 14, marginBottom: 10 },
  input: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    fontSize: 14,
  },
  primaryBtn: { backgroundColor: '#1b365d', justifyContent: 'center', paddingHorizontal: 14, borderRadius: 8 },
  aiBtn: { backgroundColor: '#6d28d9', justifyContent: 'center', paddingHorizontal: 14, borderRadius: 8 },
  addSmallBtn: { backgroundColor: '#1b365d', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  btnText: { color: '#ffffff', fontWeight: '600', fontSize: 13 },
  suggestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 8,
    backgroundColor: '#ffffff',
    padding: 8,
    borderRadius: 8,
  },
  suggestionText: { flex: 1, fontSize: 12, color: '#1e293b' },
  listContent: { paddingHorizontal: 14, paddingBottom: 16 },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  taskCompleted: { backgroundColor: '#f0fdf4', borderColor: '#bbf7d0' },
  taskLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#1b365d',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxDone: { backgroundColor: '#15803d', borderColor: '#15803d' },
  checkmark: { color: '#ffffff', fontWeight: '700', fontSize: 13 },
  taskText: { fontSize: 14, color: '#0f172a' },
  taskTextDone: { textDecorationLine: 'line-through', color: '#64748b' },
  category: { fontSize: 11, color: '#475569', marginTop: 2 },
  deleteBtn: { backgroundColor: '#fee2e2', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  deleteBtnText: { color: '#b91c1c', fontSize: 12, fontWeight: '600' },
  emptyText: { textAlign: 'center', color: '#64748b', marginTop: 32 },
  footer: { textAlign: 'center', fontSize: 11, color: '#64748b', padding: 10 },
});
```

</details>

### 🧪 Test Mode Avion sur smartphone
1. Ajoutez et cochez quelques tâches dans Expo Go.
2. Activez le **Mode Avion** sur votre smartphone.
3. Fermez complètement l'application puis rouvrez-la : **toutes vos tâches sont intactes** grâce à `AsyncStorage` !

---

## 🔒 Sécurité & bonnes pratiques
- Ne committez **jamais** votre fichier `.env` contenant votre clé API Gemini (il est déjà exclu dans `.gitignore`).
- En production réelle, faites transiter les appels API IA par un serveur ou une fonction serverless afin de ne jamais exposer votre clé dans le navigateur.

---

*Bonne Nuit de l'Info 2026 à toutes les équipes de l'ISITCOM Sousse !*
