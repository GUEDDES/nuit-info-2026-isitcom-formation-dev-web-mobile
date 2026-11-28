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
