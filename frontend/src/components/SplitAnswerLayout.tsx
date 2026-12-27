import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

type AnswerVariant = 'a' | 'b';

interface SplitAnswerLayoutProps {
  optionA: string;
  optionB: string;
  question?: string;
  roundLabel: string;
  category?: string;
  scoreLabel: string;
  scenario?: string;
  selectedChoice: string | null;
  disabled: boolean;
  dimUnselected?: boolean;
  revealChoices?: string[];
  myRevealChoice?: string | null;
  opponentRevealChoice?: string | null;
  countdown?: ReactNode;
  onSelect: (choice: string, variant: AnswerVariant) => void;
}

function roundProgress(roundLabel: string) {
  const [currentRaw, totalRaw] = roundLabel.split('/').map((part) => Number(part.trim()));
  const current = Number.isFinite(currentRaw) ? currentRaw : 0;
  const total = Number.isFinite(totalRaw) && totalRaw > 0 ? totalRaw : 0;
  return {
    current,
    total,
    progress: total > 0 ? Math.min(100, Math.max(0, (current / total) * 100)) : 0,
  };
}

export function SplitAnswerLayout({
  optionA,
  optionB,
  question,
  roundLabel,
  category,
  scoreLabel,
  scenario,
  selectedChoice,
  disabled,
  dimUnselected = false,
  revealChoices = [],
  myRevealChoice,
  opponentRevealChoice,
  countdown,
  onSelect,
}: SplitAnswerLayoutProps) {
  const [pressedVariant, setPressedVariant] = useState<AnswerVariant | null>(null);
  const progress = roundProgress(roundLabel);
  const selectedA = selectedChoice === optionA;
  const selectedB = selectedChoice === optionB;
  const revealA = revealChoices.includes(optionA);
  const revealB = revealChoices.includes(optionB);

  useEffect(() => {
    if (pressedVariant === null) return;
    const timer = window.setTimeout(() => setPressedVariant(null), 140);
    return () => window.clearTimeout(timer);
  }, [pressedVariant]);

  function answerClasses(variant: AnswerVariant) {
    const selected = variant === 'a' ? selectedA : selectedB;
    const revealPicked = variant === 'a' ? revealA : revealB;
    const revealMine = variant === 'a' ? myRevealChoice === optionA : myRevealChoice === optionB;
    const revealOpponent = variant === 'a'
      ? opponentRevealChoice === optionA
      : opponentRevealChoice === optionB;
    const dimmed = dimUnselected && selectedChoice !== null && !selected && !revealPicked;
    return [
      'answer-button',
      selected ? 'is-selected' : '',
      pressedVariant === variant ? 'is-pressing' : '',
      dimmed ? 'is-dimmed' : '',
      revealPicked ? 'is-reveal-picked' : '',
      revealMine ? 'is-my-choice' : '',
      revealOpponent ? 'is-opponent-choice' : '',
    ].filter(Boolean).join(' ');
  }

  function handleSelect(choice: string, variant: AnswerVariant) {
    setPressedVariant(variant);
    onSelect(choice, variant);
  }

  return (
    <section className="game-stage" aria-label="Choose one answer">
      <div className="game-stage__meta">
        <div className="game-round">
          <span>{roundLabel}</span>
          <span className="game-round__track" aria-hidden="true">
            <span style={{ '--round-progress': `${progress.progress}%` } as CSSProperties} />
          </span>
        </div>
        <div className="game-stage__context">
          {category && <span>{category}</span>}
        </div>
        <div className="game-sync">
          <span>Sync</span>
          <strong>{scoreLabel}</strong>
        </div>
      </div>

      <div className="game-question">
        {scenario && <p className="game-scenario">{scenario}</p>}
        <div className="game-question__type">
          <span className="game-question__ghost" aria-hidden="true">
            {question || 'Which feels more like you?'}
          </span>
          <h1>{question || 'Which feels more like you?'}</h1>
        </div>
      </div>

      <div className="game-options">
        <button
          type="button"
          className={answerClasses('a')}
          onClick={() => handleSelect(optionA, 'a')}
          disabled={disabled}
          aria-pressed={selectedA}
        >
          <span>{optionA}</span>
        </button>
        <button
          type="button"
          className={answerClasses('b')}
          onClick={() => handleSelect(optionB, 'b')}
          disabled={disabled}
          aria-pressed={selectedB}
        >
          <span>{optionB}</span>
        </button>
      </div>

      <div className="game-stage__footer">
        {countdown}
        {selectedChoice && <p className="game-lock-status">Choice locked · Waiting for the other mind</p>}
      </div>
    </section>
  );
}
