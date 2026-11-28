# Étape 4 : Stockage Local (`localStorage`) & Fonctionnement Hors Ligne

## 🎯 Objectif
Sauvegarder automatiquement les tâches dans le navigateur (`localStorage`) et détecter les coupures Internet en temps réel (`navigator.onLine`).

## 🧪 Test Hors Ligne (Chrome DevTools)
1. Lancez l'application (`npm install && npm run dev`).
2. Ouvrez DevTools (`F12`) → onglet **Network** → sélectionnez **Offline**.
3. Le bandeau passe en ambre (**Mode Hors Ligne actif**).
4. Ajoutez une tâche, cochez-en une autre, puis appuyez sur `F5` : **vos données persistent !**
5. Inspectez **Application → Local Storage** pour voir la clé `nuit_info_tasks`.

➡️ [Étape suivante : Étape 5 — API IA Google Gemini](../etape-5-ia-gemini/)
