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
