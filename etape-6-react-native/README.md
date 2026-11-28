# Étape 6 : Application Mobile Expo (AsyncStorage Hors Ligne + API Google Gemini)

## 🎯 Objectif
Construire l'application mobile avec **React Native & Expo Go**, sans aucun serveur local à configurer :
- Persistance hors ligne dans **`AsyncStorage`** (fonctionne en Mode Avion) ;
- Appel direct à l'API **Google Gemini** avec **Axios**.

## 🚀 Démarrage

```bash
cd etape-6-react-native
npm install
cp .env.example .env
# (Optionnel) Ajoutez EXPO_PUBLIC_GEMINI_API_KEY=... dans .env
npx expo start --tunnel
```

Scannez le QR Code avec **Expo Go** sur votre smartphone.

## 🧪 Test Mode Avion
1. Ajoutez et cochez des tâches sur votre téléphone.
2. Activez le **Mode Avion**.
3. Fermez complètement Expo Go puis rouvrez l'application : **vos tâches sont toujours là** grâce à `AsyncStorage`.
