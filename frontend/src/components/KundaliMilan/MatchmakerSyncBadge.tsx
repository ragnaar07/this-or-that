export function MatchmakerSyncBadge() {
  return (
    <div className="matchmaker-badge-card" aria-label="Matchmaking Harmony Features">
      <div className="matchmaker-badge-header">
        <div className="badge-pulse-indicator">
          <span className="pulse-dot" />
          <span className="badge-header-label">ASTRONOMICAL KUNDALI SYSTEM</span>
        </div>
        <span className="badge-version">Vedic 36-Gun</span>
      </div>

      <div className="matchmaker-features-row">
        <div className="match-feature-pill">
          <span className="feat-icon">🧬</span>
          <div className="feat-text">
            <strong>8 Kootas</strong>
            <small>Varna to Nadi</small>
          </div>
        </div>

        <div className="match-feature-pill">
          <span className="feat-icon">🧘</span>
          <div className="feat-text">
            <strong>Swabhav</strong>
            <small>Nature & Temperament</small>
          </div>
        </div>

        <div className="match-feature-pill">
          <span className="feat-icon">🪐</span>
          <div className="feat-text">
            <strong>Planetary</strong>
            <small>Moon & Nakshatra</small>
          </div>
        </div>

        <div className="match-feature-pill">
          <span className="feat-icon">🛡️</span>
          <div className="feat-text">
            <strong>Dosha Check</strong>
            <small>Manglik & Bhakoot</small>
          </div>
        </div>
      </div>
    </div>
  );
}
