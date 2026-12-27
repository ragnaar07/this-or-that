import type { GameResult, RoundType } from '../types/game';

interface RevealScreenProps {
  result: GameResult;
  hostChoice: string | null;
  guestChoice: string | null;
  hostName: string;
  guestName: string | null;
  roundType?: RoundType;
  liveReaction?: string | null;
  hostPrediction?: string | null;
  guestPrediction?: string | null;
  hostPredictionResult?: 'CORRECT' | 'WRONG' | null;
  guestPredictionResult?: 'CORRECT' | 'WRONG' | null;
}

export function RevealScreen({
  result,
  hostChoice,
  guestChoice,
  hostName,
  guestName,
}: RevealScreenProps) {
  const isSync = result === 'MATCH';
  const isNoAnswer = hostChoice === null || guestChoice === null;
  const state = isNoAnswer ? 'no-answer' : isSync ? 'sync' : 'static';
  const title = isNoAnswer ? 'NO ANSWER' : isSync ? 'SYNC' : 'STATIC';
  const description = isNoAnswer
    ? 'The signal timed out.'
    : isSync
    ? 'You chose the same frequency.'
    : 'Two different instincts.';

  return (
    <div
      className={`reveal-screen is-${state}`}
      role="status"
      aria-live="assertive"
      aria-label={title}
    >
      <div className="reveal-screen__glow" aria-hidden="true" />
      <div className="reveal-screen__content">
        <span className="reveal-kicker">
          {isNoAnswer ? 'Signal missed' : isSync ? 'One signal' : 'Opposite signals'}
        </span>
        <h1>{title}</h1>
        <p>{description}</p>

        <div className="reveal-choices">
          <div>
            <span>{hostName}</span>
            <strong>{hostChoice ?? 'No answer'}</strong>
          </div>
          <div className="reveal-choices__mark" aria-hidden="true">
            {isNoAnswer ? '—' : isSync ? '=' : '×'}
          </div>
          <div>
            <span>{guestName || 'Player two'}</span>
            <strong>{guestChoice ?? 'No answer'}</strong>
          </div>
        </div>

        <span className="reveal-next">Next signal…</span>
      </div>
    </div>
  );
}
