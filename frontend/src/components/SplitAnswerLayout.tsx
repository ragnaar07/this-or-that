import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { TigerMascot } from './TigerMascot';

type AnswerVariant = 'a' | 'b';

const CATEGORY_ICONS: Record<string, string> = {
  'food & chai': '🍛',
  'money & career': '💼',
  'indian everyday life': '🏠',
  'bollywood & cinema': '🎬',
  'cinema & entertainment': '🎬',
  'cricket & sports': '🏏',
  'crazy & superpowers': '⚡',
  'deep & philosophy': '🧠',
  'friendship & relationships': '💬',
  'public life & culture': '🏛️',
  'digital & memes': '📱',
};

interface SplitAnswerLayoutProps {
  optionA: string;
  optionB: string;
  roundLabel: string;
  category?: string;
  scoreLabel: string;
  roundBadgeLabel?: string;
  scenario?: string;
  selectedChoice: string | null;
  disabled: boolean;
  dimUnselected?: boolean;
  revealChoices?: string[];
  myRevealChoice?: string | null;
  opponentRevealChoice?: string | null;
  predictionNotice?: ReactNode;
  countdown?: ReactNode;
  isPredictionRound?: boolean;
  predictionStep?: 1 | 2;
  opponentName?: string;
  onSelect: (choice: string, variant: AnswerVariant) => void;
}

function getCategoryIcon(category?: string) {
  if (!category) return null;
  return CATEGORY_ICONS[category.trim().toLowerCase()] ?? '✨';
}

function answerLengthClass(label: string) {
  const length = label.trim().length;
  if (length > 72) return 'split-answer-panel__label--xl';
  if (length > 52) return 'split-answer-panel__label--lg';
  if (length > 34) return 'split-answer-panel__label--md';
  return '';
}

interface AnswerPanelProps {
  label: string;
  variant: AnswerVariant;
  selected: boolean;
  pressing: boolean;
  dimmed: boolean;
  revealPicked: boolean;
  revealPickedByMe: boolean;
  revealPickedByOpponent: boolean;
  disabled: boolean;
  stepPrefix?: string;
  timer?: ReactNode;
  onSelect: (choice: string, variant: AnswerVariant) => void;
}

function AnswerPanel({
  label,
  variant,
  selected,
  pressing,
  dimmed,
  revealPicked,
  revealPickedByMe,
  revealPickedByOpponent,
  disabled,
  stepPrefix,
  timer,
  onSelect,
}: AnswerPanelProps) {
  const classes = [
    'split-answer-panel',
    `split-answer-panel--${variant}`,
    selected ? 'is-selected' : '',
    pressing ? 'is-pressing' : '',
    dimmed ? 'is-dimmed' : '',
    revealPicked ? 'is-reveal-picked' : '',
    revealPickedByMe ? 'is-reveal-picked-by-me' : '',
    revealPickedByOpponent ? 'is-reveal-picked-by-opponent' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      onClick={() => onSelect(label, variant)}
      disabled={disabled}
      aria-pressed={selected}
      aria-label={`Choose ${label}`}
      id={`option-${variant}-panel`}
    >
      <span className="split-answer-panel__inner">
        {stepPrefix && !revealPicked && (
          <span className="split-answer-step-tag">
            {stepPrefix}
          </span>
        )}
        <span className={`split-answer-panel__label ${answerLengthClass(label)}`.trim()}>{label}</span>
        {timer && (
          <span className="split-answer-panel__timer">
            {timer}
          </span>
        )}
      </span>
    </button>
  );
}

function getRoundProgress(roundLabel: string) {
  const [currentRaw, totalRaw] = roundLabel.split('/').map((part) => Number(part.trim()));
  const current = Number.isFinite(currentRaw) ? currentRaw : 0;
  const total = Number.isFinite(totalRaw) && totalRaw > 0 ? totalRaw : 0;
  const progress = total > 0 ? Math.min(100, Math.max(0, (current / total) * 100)) : 0;
  return { current, total, progress };
}

export function SplitAnswerLayout({
  optionA,
  optionB,
  roundLabel,
  category,
  scoreLabel,
  roundBadgeLabel,
  scenario,
  selectedChoice,
  disabled,
  dimUnselected = false,
  revealChoices = [],
  myRevealChoice,
  opponentRevealChoice,
  predictionNotice,
  countdown,
  isPredictionRound,
  predictionStep,
  opponentName,
  onSelect,
}: SplitAnswerLayoutProps) {
  const [pressedVariant, setPressedVariant] = useState<AnswerVariant | null>(null);
  const selectedA = selectedChoice === optionA;
  const selectedB = selectedChoice === optionB;
  const shouldDim = dimUnselected && selectedChoice !== null;
  const revealPickedA = revealChoices.includes(optionA);
  const revealPickedB = revealChoices.includes(optionB);
  const categoryIcon = getCategoryIcon(category);
  const roundProgress = getRoundProgress(roundLabel);

  let stepPrefixA: string | undefined;
  let stepPrefixB: string | undefined;

  if (isPredictionRound) {
    if (predictionStep === 1) {
      stepPrefixA = `${opponentName || 'Partner'}`;
      stepPrefixB = `${opponentName || 'Partner'}`;
    } else if (predictionStep === 2) {
      stepPrefixA = 'You';
      stepPrefixB = 'You';
    }
  }

  useEffect(() => {
    if (pressedVariant === null) return;
    const timer = window.setTimeout(() => {
      setPressedVariant(null);
    }, 140);

    return () => window.clearTimeout(timer);
  }, [pressedVariant]);

  function handleSelect(choice: string, variant: AnswerVariant) {
    setPressedVariant(variant);
    onSelect(choice, variant);
  }

  return (
    <section className="split-answer-layout" aria-label="Choose one answer">
      <div className="split-answer-meta" aria-label={`${roundLabel}${category ? `, ${category}` : ''}`}>
        <div className="split-answer-statusbar">
          <div className="split-answer-progress" aria-label={`Round ${roundLabel}`}>
            <span className="split-answer-progress__track" aria-hidden="true">
              <span
                className="split-answer-progress__fill"
                style={{ '--round-progress': `${roundProgress.progress}%` } as CSSProperties}
              />
            </span>
            <span className="split-answer-progress__text">
              {roundProgress.total > 0 ? `${roundProgress.current}/${roundProgress.total}` : roundLabel}
            </span>
          </div>

          <div className="split-answer-status-copy">
            {roundBadgeLabel && (
              <span className="split-answer-mode-text">{roundBadgeLabel}</span>
            )}
            {category && (
              <span className="split-answer-category">
                {categoryIcon && (
                  <span className="split-answer-category__icon" aria-hidden="true">
                    {categoryIcon}
                  </span>
                )}
                <span>{category}</span>
              </span>
            )}
            {scenario && (
              <span className="split-answer-scenario-inline">{scenario}</span>
            )}
            {predictionNotice}
          </div>

          <div className="split-answer-score" aria-label={`${scoreLabel} matched`}>
            <span aria-hidden="true">⚡</span>
            <strong>{scoreLabel}</strong>
          </div>
        </div>

        <TigerMascot
          mood={selectedChoice ? 'waiting' : 'focused'}
          position="game"
          size="sm"
          showSpeech={false}
          className="split-answer-tiger"
        />
      </div>

      <div className="split-answer-panels">
        <AnswerPanel
          label={optionA}
          variant="a"
          selected={selectedA}
          pressing={pressedVariant === 'a'}
          dimmed={shouldDim && !selectedA && !revealPickedA}
          revealPicked={revealPickedA}
          revealPickedByMe={myRevealChoice === optionA}
          revealPickedByOpponent={opponentRevealChoice === optionA}
          disabled={disabled}
          stepPrefix={stepPrefixA}
          onSelect={handleSelect}
        />
        <div className="split-answer-divider" aria-hidden="true" />
        <AnswerPanel
          label={optionB}
          variant="b"
          selected={selectedB}
          pressing={pressedVariant === 'b'}
          dimmed={shouldDim && !selectedB && !revealPickedB}
          revealPicked={revealPickedB}
          revealPickedByMe={myRevealChoice === optionB}
          revealPickedByOpponent={opponentRevealChoice === optionB}
          disabled={disabled}
          stepPrefix={stepPrefixB}
          timer={countdown}
          onSelect={handleSelect}
        />
      </div>
    </section>
  );
}
