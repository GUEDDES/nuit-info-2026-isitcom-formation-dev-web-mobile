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
