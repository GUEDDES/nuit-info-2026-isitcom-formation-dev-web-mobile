// ============================================================================
// TODO Étape 4 : Détecter l'état réseau (En ligne / Hors ligne)
// ============================================================================
// Objectifs :
// 1. Initialiser useState(navigator.onLine)
// 2. Écouter les événements window 'online' et 'offline' dans useEffect
// 3. Nettoyer les écouteurs dans le return du useEffect

import { useState } from 'react';

export function useOnlineStatus() {
  const [isOnline] = useState(navigator.onLine);
  // TODO : Ajouter useEffect avec window.addEventListener('online' / 'offline')
  return isOnline;
}
