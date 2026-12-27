interface GameHeaderProps {
  matches: number;
  total: number;
  hostName?: string;
  guestName?: string | null;
  onLeave: () => void;
  showScore?: boolean;
  showMatchup?: boolean;
}

export function GameHeader({
  matches,
  total,
  hostName,
  guestName,
  onLeave,
  showScore = true,
  showMatchup = true,
}: GameHeaderProps) {
  return (
    <header className="game-header">
      <div className="game-header__brand">
        <span className="brand-mark">S</span>
        <span>SYNQ</span>
      </div>
      <div className="game-header__context">
        {showMatchup && hostName && guestName ? (
          <div className="game-header__matchup" aria-label={`Matchup: ${hostName} versus ${guestName}`}>
            <span>{hostName}</span>
            <span aria-hidden="true">×</span>
            <span>{guestName}</span>
          </div>
        ) : showScore ? (
          <div className="game-header__score" aria-label={`${matches} of ${total} rounds matched`}>
            <strong>{matches}</strong><span>/ {total} sync</span>
          </div>
        ) : null}
      </div>
      <button
        className="game-header__leave"
        onClick={onLeave}
        aria-label="Leave game and view results"
        id="leave-game-btn"
      >
        Leave
      </button>
    </header>
  );
}
