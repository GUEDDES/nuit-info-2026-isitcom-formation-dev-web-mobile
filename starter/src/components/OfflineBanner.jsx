// ============================================================================
// TODO Étape 4 : Bandeau d'état réseau En ligne / Hors ligne (OfflineBanner)
// ============================================================================
// Props attendues : { isOnline }
// Classes CSS déjà prêtes dans App.css : .status-online et .status-offline

export function OfflineBanner({ isOnline }) {
  return (
    <div className={isOnline ? 'status-online' : 'status-offline'}>
      TODO : Compléter OfflineBanner.jsx
    </div>
  );
}
