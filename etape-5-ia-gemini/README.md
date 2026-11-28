# Étape 5 : Consommer l'API IA Google Gemini avec Axios (+ Mode Hors Ligne)

## 🎯 Objectif
Connecter l'application React directement à l'API **Google Gemini** (`POST https://generativelanguage.googleapis.com/v1/interactions`, modèle `gemini-4-hydrogen`) avec **Axios**, tout en gardant la persistance **hors ligne** (`localStorage`).

## 🚀 Démarrage
```bash
cd etape-5-ia-gemini
npm install
cp .env.example .env
# Collez votre clé gratuite Google AI Studio dans .env : VITE_GEMINI_API_KEY=...
npm run dev
```
> Sans clé dans `.env`, un **mode démo** intégré fonctionne automatiquement pour tester l'interface en salle.

## 🧪 Test rapide dans Postman
- **POST** `https://generativelanguage.googleapis.com/v1/interactions`
- **Headers** : `x-goog-api-key: VOTRE_CLE` et `Content-Type: application/json`
- **Body (raw → JSON)** :
```json
{
  "model": "gemini-4-hydrogen",
  "input": "Donne 3 tâches courtes pour préparer la Nuit de l Info"
}
```

➡️ [Étape suivante : Étape 6 — Application Mobile Expo](../etape-6-react-native/)
