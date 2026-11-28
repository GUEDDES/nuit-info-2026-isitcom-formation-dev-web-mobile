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
