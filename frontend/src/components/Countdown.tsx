import { useCountdown } from '../hooks/useCountdown';
import type { CSSProperties } from 'react';

interface CountdownProps {
  deadline: number | null;
  hasAnswered: boolean;
  timeLimit?: number;
  format?: 'QUICK' | 'SITUATIONAL';
  variant?: 'ring' | 'bar';
}

export function Countdown({ deadline, hasAnswered, timeLimit = 16, format = 'SITUATIONAL', variant = 'ring' }: CountdownProps) {
  const { secondsLeft, progress, isUrgent, isExpired } = useCountdown(deadline, timeLimit);
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progress);

  const tone = isExpired ? 'expired' : isUrgent ? 'urgent' : progress <= 0.34 ? 'warning' : 'steady';

  let statusText = format === 'QUICK' ? 'Pick fast' : 'Choose';
  if (isExpired) {
    statusText = "Time's up";
  } else if (hasAnswered) {
    statusText = 'Waiting';
  }

  if (variant === 'bar') {
    return (
      <div
        className={`countdown-area countdown-area--bar countdown-area--${tone}`}
        aria-label={`${secondsLeft} seconds remaining`}
        style={{ '--countdown-progress': `${progress * 100}%` } as CSSProperties}
      >
        <span className="countdown-bar-fill" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      className={`countdown-area countdown-area--ring countdown-area--${tone}`}
      aria-label={`${secondsLeft} seconds remaining`}
      style={{ '--countdown-progress': `${progress * 100}%` } as CSSProperties}
    >
      <div className="countdown-ring" aria-hidden="true">
        <svg className="countdown-ring-svg" viewBox="0 0 72 72">
          <circle
            className="countdown-ring-track"
            cx="36"
            cy="36"
            r={radius}
          />
          <circle
            className="countdown-ring-progress"
            cx="36"
            cy="36"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={strokeOffset}
          />
        </svg>
        <span className={`countdown-number${isUrgent ? ' urgent' : ''}${isExpired ? ' expired' : ''}`}>
          {isExpired ? '0' : secondsLeft}
        </span>
      </div>
      <div className="countdown-copy">
        <span className="countdown-status">
          {statusText}
        </span>
      </div>
    </div>
  );
}
