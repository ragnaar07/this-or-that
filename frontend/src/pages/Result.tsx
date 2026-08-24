import { useState, useEffect, useCallback, useRef, type CSSProperties } from 'react';
import type { PlayerSession, RoomState } from '../types/game';
import { TigerMascot } from '../components/TigerMascot';
import { shareResultCard } from '../utils/generateResultCard';
import { api } from '../services/api';
import { usePolling } from '../hooks/usePolling';

interface ResultProps {
  session: PlayerSession;
  room: RoomState;
  onPlayAgain: (newRoom?: RoomState) => void;
  onGoHome: () => void;
}

interface AnimatedCompatibilityScoreProps {
  value: number;
}

const REMATCH_POLL_INTERVAL_MS = 800;
const REMATCH_WATCH_WINDOW_MS = 60_000;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function AnimatedCompatibilityScore({ value }: AnimatedCompatibilityScoreProps) {
  const scoreRef = useRef<HTMLDivElement | null>(null);
  const hasPlayedRef = useRef(false);
  const frameRef = useRef<number | null>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const [payoff, setPayoff] = useState<'confetti' | 'shake' | null>(null);

  useEffect(() => {
    const node = scoreRef.current;
    if (!node) return;

    function startAnimation() {
      if (hasPlayedRef.current) return;
      hasPlayedRef.current = true;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setDisplayValue(value);
        return;
      }

      const startedAt = performance.now();
      const duration = 1200;

      function tick(now: number) {
        const progress = Math.min(1, (now - startedAt) / duration);
        setDisplayValue(Math.round(value * easeOutCubic(progress)));

        if (progress < 1) {
          frameRef.current = window.requestAnimationFrame(tick);
          return;
        }

        setDisplayValue(value);
        if (value >= 70) {
          setPayoff('confetti');
          window.setTimeout(() => setPayoff(null), 1400);
        } else if (value < 20) {
          setPayoff('shake');
          window.setTimeout(() => setPayoff(null), 700);
        }
      }

      frameRef.current = window.requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window)) {
      startAnimation();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.55 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [value]);

  const confettiPieces = Array.from({ length: 22 }, (_, index) => {
    const style = {
      '--x': `${8 + ((index * 19) % 84)}%`,
      '--dx': `${((index % 7) - 3) * 18}px`,
      '--delay': `${(index % 6) * 32}ms`,
      '--rotate': `${(index * 37) % 180}deg`,
      '--color': ['#ec4899', '#7c3aed', '#00e5a0', '#fff176'][index % 4],
    } as CSSProperties;

    return <span key={index} className="compatibility-confetti__piece" style={style} />;
  });

  return (
    <div
      ref={scoreRef}
      className={`result-match-pill result-match-pill--animated${payoff === 'shake' ? ' result-match-pill--low-shake' : ''}`}
      style={{ '--score-progress': `${displayValue}%` } as CSSProperties}
      aria-label={`${value}% compatibility`}
    >
      {payoff === 'confetti' && (
        <span className="compatibility-confetti" aria-hidden="true">
          {confettiPieces}
        </span>
      )}
      <span className="compatibility-score-number">{displayValue}%</span>
      <span className="compatibility-score-label">COMPATIBILITY</span>
    </div>
  );
}

export function Result({ session, room, onPlayAgain, onGoHome }: ResultProps) {
  const [toast, setToast] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRestarting, setIsRestarting] = useState(false);
  const [isWatchingForRematch, setIsWatchingForRematch] = useState(true);

  useEffect(() => {
    setIsWatchingForRematch(true);
    const timer = window.setTimeout(() => {
      setIsWatchingForRematch(false);
    }, REMATCH_WATCH_WINDOW_MS);

    return () => window.clearTimeout(timer);
  }, [session.roomCode, session.playerId]);

  // Poll room briefly on Result screen: if opponent restarts, transition both players immediately.
  const pollRoom = useCallback(async () => {
    try {
      const res = await api.pollRoom(session.roomCode, session.playerId, session.sessionId);
      if (res.error) {
        if (res.status === 409) {
          showToast(res.error);
          setIsWatchingForRematch(false);
        }
        return;
      }

      if (res.room && res.room.status === 'PLAYING' && res.room.roundNumber === 1 && !res.room.finalReport) {
        onPlayAgain(res.room);
      }
    } catch {}
  }, [session.roomCode, session.playerId, session.sessionId, onPlayAgain]);

  usePolling(pollRoom, REMATCH_POLL_INTERVAL_MS, isWatchingForRematch && !isRestarting);

  async function handlePlayAgain() {
    if (isRestarting) return;
    setIsRestarting(true);
    try {
      const res = await api.restartRoom(session.roomCode, session.playerId, session.sessionId);
      if (res.room) {
        onPlayAgain(res.room);
        return;
      }
      if (res.error) {
        showToast(res.error);
      }
    } catch (err) {
      console.error(err);
      showToast('Could not restart match. Try again.');
    } finally {
      setIsRestarting(false);
    }
  }

  const report = room.finalReport;
  const isInterrupted = room.status === 'INTERRUPTED' || (report && report.isPartial);

  const hostName = room.hostPlayerName || 'Player 1';
  const guestName = room.guestPlayerName || 'Player 2';

  const matchPct = report
    ? report.matchPercentage
    : room.total > 0
    ? Math.round((room.matches / room.total) * 100)
    : 0;
  const completed = report ? report.completedQuestions : room.total;
  const totalQuestions = report ? report.totalQuestions : room.totalRounds;
  const matches = room.matches;
  const roundRecapItems = room.history || [];
  const resultHighlights: Array<{ label: string; value: string }> = [];

  if (report?.strongestMatches?.[0]) {
    resultHighlights.push({ label: 'Same pick', value: report.strongestMatches[0] });
  }

  if (report?.biggestDifferences?.[0]) {
    resultHighlights.push({ label: 'Split pick', value: report.biggestDifferences[0] });
  }

  if (report?.conversationStarters?.[0]) {
    resultHighlights.push({ label: 'Ask next', value: report.conversationStarters[0] });
  } else if (report?.mostUnexpectedMatch) {
    resultHighlights.push({ label: 'Surprise', value: report.mostUnexpectedMatch });
  }

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }

  async function handleShare() {
    if (!report) return;
    setIsGenerating(true);
    try {
      const shared = await shareResultCard(report, hostName, guestName);
      if (shared) {
        showToast('Shared successfully! ⚡');
      } else {
        handleCopy();
      }
    } catch (err) {
      console.error(err);
      handleCopy();
    } finally {
      setIsGenerating(false);
    }
  }

  function handleCopy() {
    const text = `⚡ THIS ⚡ THAT — Match Result ⚡\n${hostName} × ${guestName}\nScore: ${matchPct}% MATCH RATE (${matches}/${completed} matched)\nHeadline: "${report?.headline || 'Same Brain, Different Chaos'}"\nPlay now: ${window.location.origin}`;
    navigator.clipboard.writeText(text);
    showToast('Result copied to clipboard! 📋');
  }

  const resultActions = (
    <div className="result-actions result-actions--under-card">
      <button
        className="btn btn--pink"
        onClick={handlePlayAgain}
        disabled={isRestarting}
        id="play-again-btn"
      >
        {isRestarting ? 'Restarting...' : 'Play Again'}
      </button>

      <button
        className="btn btn--primary btn--share"
        onClick={handleShare}
        disabled={isGenerating || !report}
        id="share-result-btn"
      >
        {isGenerating ? 'Generating...' : 'Share'}
      </button>

      <button
        className="btn btn--secondary"
        onClick={onGoHome}
        id="result-home-btn"
      >
        Home
      </button>
    </div>
  );
  return (
    <div className="app-wrapper">
      <div className="screen result-screen-container result-screen-container--clean">
        <div className={`result-badge ${isInterrupted || room.resultType === 'WIN_BY_DEFAULT' || room.status === 'ABANDONED' ? 'result-badge--interrupted' : 'result-badge--complete'}`}>
          {room.status === 'ABANDONED' || room.completionReason === 'BOTH_DISCONNECTED'
            ? 'Draw'
            : room.resultType === 'WIN_BY_DEFAULT' || room.completionReason === 'PLAYER_DISCONNECTED' || room.completionReason === 'PLAYER_LEFT'
            ? (room.winnerPlayerId === session.playerId ? 'You won' : 'Finished')
            : isInterrupted
            ? 'Ended'
            : 'Complete'}
        </div>

        {(room.resultType === 'WIN_BY_DEFAULT' || room.completionReason === 'PLAYER_DISCONNECTED' || room.completionReason === 'PLAYER_LEFT') && (
          <div className={`interrupted-banner ${room.winnerPlayerId === session.playerId ? 'default-win-banner' : ''}`}>
            <div className="interrupted-title">
              {room.winnerPlayerId === session.playerId
                ? `${room.loserName || 'Opponent'} left. You win.`
                : room.loserPlayerId === session.playerId
                ? `You left. ${room.winnerName || 'Opponent'} wins.`
                : `${room.winnerName || 'Winner'} wins.`}
            </div>
            <div className="interrupted-text">
              {completed}/{totalQuestions} rounds counted.
            </div>
          </div>
        )}

        {(room.status === 'ABANDONED' || room.completionReason === 'BOTH_DISCONNECTED') && (
          <div className="interrupted-banner">
            <div className="interrupted-title">Match abandoned</div>
            <div className="interrupted-text">
              {completed} answered rounds counted.
            </div>
          </div>
        )}

        {isInterrupted && !room.resultType && room.status !== 'ABANDONED' && (
          <div className="interrupted-banner">
            <div className="interrupted-title">
              {room.leftBy === 'both'
                ? 'Both players left'
                : room.leftBy === session.role
                ? 'You left early'
                : 'Opponent left early'}
            </div>
            <div className="interrupted-text">
              {completed}/{totalQuestions} rounds counted.
            </div>
          </div>
        )}

        <div className="result-dashboard result-dashboard--clean">
          <div className="result-hero-card result-hero-card--wide result-hero-card--clean">
            <div className="result-hero-visual">
              <div className="result-mascot-container">
                <TigerMascot
                  mood={isInterrupted ? 'opponentLeft' : matchPct >= 80 ? 'resultHigh' : matchPct >= 50 ? 'resultMedium' : 'resultLow'}
                  position="result"
                  size="lg"
                  showSpeech={false}
                />
              </div>
              <AnimatedCompatibilityScore value={matchPct} />
            </div>

            <div className="result-hero-summary">
              <div className="result-matchup-names">
                {hostName} <span className="result-matchup-cross">⚡</span> {guestName}
              </div>
              <div className="result-headline">
                {report?.headline || 'Same brain, different chaos'}
              </div>
              <div className="result-score-sub result-score-sub--compact">
                <span><strong>{completed}</strong>/{totalQuestions} rounds</span>
                <span><strong>{matches}</strong> matches</span>
                <span><strong>{matchPct}%</strong> sync</span>
              </div>
              {roundRecapItems.length > 0 && (
                <div className="result-round-recap-strip" aria-label="Round by round result recap">
                  {roundRecapItems.map((round) => (
                    <span
                      key={round.roundNumber}
                      className={`result-round-dot ${round.result === 'MATCH' ? 'result-round-dot--match' : 'result-round-dot--miss'}`}
                      title={`Round ${round.roundNumber}: ${round.result === 'MATCH' ? 'Match' : 'No match'}`}
                    >
                      {round.roundNumber}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {resultHighlights.length > 0 && (
          <div className="result-glance-grid" aria-label="Result highlights">
            {resultHighlights.slice(0, 3).map((item) => (
              <div className="result-glance-card" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        )}

        {resultActions}

        {/* Toast feedback */}
        {toast && <div className="toast-notification">{toast}</div>}
      </div>
    </div>
  );
}
