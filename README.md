# Formation Développement Web & Mobile — Nuit de l'Info 2026 (ISITCOM)

**Formateur :** Dr. Abdelweheb Gueddes — ISITCOM Sousse  
**Support de présentation (PDF) :** [Formation_Nuit_Info_2026.pdf](./Formation_Nuit_Info_2026.pdf)

> Atelier pratique **100 % sans backend** (zéro serveur à installer) pour bâtir de A à Z un gestionnaire de tâches **Web (React + Vite)** et **Mobile (React Native + Expo)** avec :
> - **Stockage local & mode hors ligne** (`localStorage` sur Web, `AsyncStorage` sur Mobile) ;
> - **Consommation d'une API d'IA (Google Gemini)** avec **Axios** et test préalable sur **Postman**.

---

## Prérequis

| Outil | Rôle | Vérification |
| :--- | :--- | :--- |
| **Node.js 20+ (LTS)** | Exécuter Vite, React et Expo | `node -v` et `npm -v` |
| **VS Code** | Éditeur de code | [code.visualstudio.com](https://code.visualstudio.com) |
| **Postman** | Tester l'API Google Gemini avant de coder | [postman.com](https://www.postman.com/downloads/) |
| **Clé API Google Gemini (gratuite)** | Appeler le modèle `gemini-4-hydrogen` | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) |
| **Expo Go** (sur smartphone) | Lancer l'app mobile en scannant le QR Code | Google Play / App Store |

> **Astuce en salle :** Si vous n'avez pas encore de clé API Gemini, l'Étape 5 et l'Étape 6 incluent un **mode démo automatique** pour tester toute l'interface sans blocage.

---

## Organisation du dépôt

```text
nuit-info-2026-isitcom-formation-dev-web-mobile/
├── Formation_Nuit_Info_2026.pdf      # Diaporama complet de la formation (17 slides)
├── README.md                         # Guide pas-à-pas (commandes + code exact)
├── starter/                          # PROJET DE DÉPART (CSS complet + fichiers TODO à compléter)
├── etape-1-ui-statique/              # Corrigé Étape 1 : Interface statique React & Vite
├── etape-2-usestate-formulaire/      # Corrigé Étape 2 : État (useState) & Formulaire
├── etape-3-composants-props/         # Corrigé Étape 3 : Composants (TaskForm, TaskItem) & Props
├── etape-4-offline-localstorage/     # Corrigé Étape 4 : Stockage localStorage & Mode Hors Ligne
├── etape-5-ia-gemini/                # Corrigé Étape 5 : API IA Google Gemini avec Axios
└── etape-6-react-native/             # Corrigé Étape 6 : Application Mobile Expo (AsyncStorage + Gemini)
```

---

## Démarrage rapide avec le projet `starter/`

Le dossier [`starter/`](./starter/) contient déjà **tout le CSS complet** (`src/index.css` et `src/App.css`) ainsi que l'arborescence des fichiers squelettes avec des repères `// TODO` pour suivre la formation en direct :

```bash
git clone https://github.com/GUEDDES/nuit-info-2026-isitcom-formation-dev-web-mobile.git
cd nuit-info-2026-isitcom-formation-dev-web-mobile/starter
npm install
npm run dev
```

Ouvrez ensuite `http://localhost:5173` dans votre navigateur.  
*(En cas de blocage à une étape, vous pouvez basculer directement dans le dossier corrigé `etape-X/` correspondant et lancer `npm install && npm run dev`.)*

---

## Parcours pas-à-pas : Commandes & Code exact à insérer

### Étape 1 — Interface statique React & Vite

**Objectif :** Afficher une liste statique de tâches avec `.map()` et la propriété `key`.

#### Commandes

- **Option A — Continuer dans `starter/`** *(déjà lancé sur `http://localhost:5173`)* : modifiez directement `starter/src/App.jsx`.
- **Option B — Créer un projet neuf depuis zéro :**
  ```bash
  npm create vite@latest mon-app -- --template react
  cd mon-app
  npm install
  npm run dev
  ```
- **Option C — Lancer directement le corrigé :**
  ```bash
  cd etape-1-ui-statique
  npm install
  npm run dev
  ```

#### Code à insérer dans `src/App.jsx`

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

**Résultat attendu :** Les 3 tâches s'affichent avec leurs badges (`Web`, `Offline`, `IA`) ; la première apparaît barrée en vert.

---

### Étape 2 — État local (`useState`) & Formulaire

**Objectif :** Rendre la liste dynamique (ajouter, cocher/décocher, supprimer) grâce à `useState`.

#### Commandes (corrigé optionnel)

```bash
cd etape-2-usestate-formulaire
npm install
npm run dev
```

#### Code à insérer dans `src/App.jsx`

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

**Observation importante :** Ajoutez une tâche puis appuyez sur **F5** — elle disparaît ! C'est exactement ce que l'Étape 4 va résoudre.

---

### Étape 3 — Découpage en Composants & Props

**Objectif :** Séparer le formulaire (`TaskForm.jsx`) et chaque ligne (`TaskItem.jsx`) dans `src/components/`.

#### Commandes (corrigé optionnel)

```bash
cd etape-3-composants-props
npm install
npm run dev
```

#### 1. Code à insérer dans `src/components/TaskForm.jsx`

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

#### 2. Code à insérer dans `src/components/TaskItem.jsx`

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

#### 3. Code à insérer dans `src/App.jsx`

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

### Étape 4 — Stockage local (`localStorage`) & Mode Hors Ligne

**Objectif :** Sauvegarder automatiquement les tâches dans `localStorage` et afficher un bandeau en temps réel lors d'une coupure Internet (`navigator.onLine`).

#### Commandes (corrigé optionnel)

```bash
cd etape-4-offline-localstorage
npm install
npm run dev
```

#### 1. Code à insérer dans `src/storage.js`

```js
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

#### 2. Code à insérer dans `src/useOnlineStatus.js`

```js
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

#### 3. Code à insérer dans `src/components/OfflineBanner.jsx`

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

#### 4. Code à insérer dans `src/App.jsx`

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

#### Test Hors Ligne (Chrome DevTools)

1. Ouvrez DevTools (`F12`) → onglet **Network** → passez de *No throttling* à **Offline**.
2. Vérifiez que le bandeau passe en ambre (**Mode Hors Ligne actif**).
3. Ajoutez une tâche, cochez-en une autre, puis appuyez sur **F5** : **toutes vos tâches restent enregistrées**.
4. Inspectez **Application → Local Storage** pour voir la clé `nuit_info_tasks`.

---

### Étape 5 — Consommer l'API IA Google Gemini avec Axios

**Objectif :** Tester l'API Google Gemini dans **Postman**, puis connecter un assistant IA directement depuis React avec **Axios** (modèle `gemini-4-hydrogen`, sortie JSON structurée).

#### 1. Tester l'API Gemini dans Postman (avant de coder)

1. Créez une clé gratuite sur [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
2. Dans **Postman**, créez une requête **POST** vers :
   ```text
   https://generativelanguage.googleapis.com/v1/interactions
   ```
3. Onglet **Headers** :
   - `x-goog-api-key` : `VOTRE_CLE_API_GEMINI`
   - `Content-Type` : `application/json`
4. Onglet **Body → raw → JSON** :
   ```json
   {
     "model": "gemini-4-hydrogen",
     "input": "Donne 3 tâches courtes pour préparer la Nuit de l'Info"
   }
   ```
5. Cliquez sur **Send** → vérifiez le statut **200 OK** et le champ `steps[].content[0].text`.

#### 2. Commandes d'installation et configuration `.env`

- **Dans `starter/`** *(Axios est déjà dans `package.json`, sinon lancez `npm install axios`)* :
  ```bash
  cp .env.example .env
  ```
- **Ou pour lancer directement le corrigé :**
  ```bash
  cd etape-5-ia-gemini
  npm install
  cp .env.example .env
  npm run dev
  ```
- Ouvrez `.env` et collez votre clé :
  ```env
  VITE_GEMINI_API_KEY=AIzaSy_votre_cle_ici
  ```
  > Redémarrez `npm run dev` après avoir modifié `.env`. Ne committez jamais `.env` sur Git (déjà ignoré dans `.gitignore`).

#### 3. Code à insérer dans `src/gemini.js`

```js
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

#### 4. Code à insérer dans `src/components/AiAssistant.jsx`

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

#### 5. Code à insérer dans `src/App.jsx`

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

### Étape 6 — Application Mobile React Native & Expo (`AsyncStorage` + Gemini)

**Objectif :** Porter l'application sur Android et iOS avec **Expo Go** : `<div>` devient `<View>`, `<p>` devient `<Text>`, `localStorage` devient **`AsyncStorage`**, et le code **Axios + Gemini** reste identique !

#### Commandes

- **Option A — Créer un projet Expo neuf depuis zéro :**
  ```bash
  npx create-expo-app@latest mon-app-mobile --template blank
  cd mon-app-mobile
  npx expo install @react-native-async-storage/async-storage
  npm install axios
  npx expo start --tunnel
  ```
- **Option B — Lancer directement le projet prêt dans `etape-6-react-native/` :**
  ```bash
  cd etape-6-react-native
  npm install
  cp .env.example .env
  # (Optionnel) Ajoutez EXPO_PUBLIC_GEMINI_API_KEY=AIzaSy_votre_cle dans .env
  npx expo start --tunnel
  ```
  Scannez le QR Code affiché dans le terminal avec **Expo Go**.

#### 1. Code de persistance mobile dans `etape-6-react-native/storage.js`

```js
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

#### 2. Code d'appel Gemini mobile dans `etape-6-react-native/gemini.js`

```js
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

#### 3. Écran principal dans `etape-6-react-native/App.js`

Consultez le fichier complet [`etape-6-react-native/App.js`](./etape-6-react-native/App.js) qui connecte `loadTasks()`, `saveTasks()`, `suggestTasksWithGemini()`, `<TextInput />` et `<FlatList />`.

#### Test Mode Avion sur Smartphone

1. Ajoutez et cochez quelques tâches dans Expo Go.
2. Activez le **Mode Avion** sur votre téléphone.
3. Fermez complètement Expo Go puis relancez l'application : **vos tâches sont restaurées automatiquement depuis `AsyncStorage`**.

---

## Sécurité & Bonnes pratiques

- **Ne committez jamais votre fichier `.env`** (il est exclu via `.gitignore`). Partagez uniquement `.env.example`.
- En production réelle (après la Nuit de l'Info), placez votre clé API Google Gemini sur un petit proxy serveur ou une Cloud Function plutôt que dans le bundle client.
