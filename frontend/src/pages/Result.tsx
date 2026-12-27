import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { PlayerSession, RoomState } from '../types/game';
import { shareResultCard } from '../utils/generateResultCard';
import { api } from '../services/api';
import { usePolling } from '../hooks/usePolling';

interface ResultProps {
  session: PlayerSession;
  room: RoomState;
  onPlayAgain: (newRoom?: RoomState) => void;
  onGoHome: () => void;
}

const REMATCH_POLL_INTERVAL_MS = 800;
const REMATCH_WATCH_WINDOW_MS = 60_000;

function easeOutCubic(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

function AnimatedFrequency({ value }: { value: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const hasPlayed = useRef(false);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const start = () => {
      if (hasPlayed.current) return;
      hasPlayed.current = true;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setDisplayValue(value);
        return;
      }
      const startedAt = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / 1100);
        setDisplayValue(Math.round(value * easeOutCubic(progress)));
        if (progress < 1) window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) {
      start();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        start();
        observer.disconnect();
      }
    }, { threshold: 0.55 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="result-frequency"
      style={{ '--frequency-progress': `${displayValue}%` } as CSSProperties}
      aria-label={`${value}% frequency`}
    >
      <strong>{displayValue}%</strong>
      <span>Frequency</span>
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
    const timer = window.setTimeout(() => setIsWatchingForRematch(false), REMATCH_WATCH_WINDOW_MS);
    return () => window.clearTimeout(timer);
  }, [session.roomCode, session.playerId]);

  const pollRoom = useCallback(async () => {
    try {
      const res = await api.pollRoom(session.roomCode, session.playerId, session.sessionId);
      if (res.error) {
        if (res.status === 409) setIsWatchingForRematch(false);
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
      if (res.error) showToast(res.error);
    } catch {
      showToast('Could not restart. Try again.');
    } finally {
      setIsRestarting(false);
    }
  }

  const report = room.finalReport;
  const isInterrupted = room.status === 'INTERRUPTED' || Boolean(report?.isPartial);
  const hostName = room.hostPlayerName || 'Player one';
  const guestName = room.guestPlayerName || 'Player two';
  const matchPct = report
    ? report.matchPercentage
    : room.total > 0
    ? Math.round((room.matches / room.total) * 100)
    : 0;
  const completed = report ? report.completedQuestions : room.total;
  const totalQuestions = report ? report.totalQuestions : room.totalRounds;
  const matches = room.matches;
  const archetype = report?.overallVibe || (matchPct >= 75 ? 'The Quietly Connected Duo' : 'Beautifully Different');
  const headline = report?.headline || 'One signal, two minds';

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(null), 3200);
  }

  async function handleShare() {
    if (!report) return;
    setIsGenerating(true);
    try {
      const shared = await shareResultCard(report, hostName, guestName);
      if (shared) showToast('Result shared');
      else handleCopy();
    } catch {
      handleCopy();
    } finally {
      setIsGenerating(false);
    }
  }

  function handleCopy() {
    const text = `THIS OR THAT — ${hostName} × ${guestName}\nFrequency: ${matchPct}%\n${headline}\nPlay free: ${window.location.origin}`;
    navigator.clipboard.writeText(text).catch(() => {});
    showToast('Result copied');
  }

  return (
    <main className="result-screen">
      <header className="synq-topbar">
        <div className="brand-lockup">
          <span className="brand-mark">S</span>
          <span>SYNQ</span>
        </div>
        <span className="result-status">{isInterrupted ? 'Partial signal' : 'Signal complete'}</span>
      </header>

      <section className="result-hero">
        <AnimatedFrequency value={matchPct} />
        <button type="button" className="primary-button result-play-again" onClick={handlePlayAgain} disabled={isRestarting}>
          {isRestarting ? 'Restarting…' : 'Play again'}
          {!isRestarting && <span aria-hidden="true">→</span>}
        </button>
        <h1>{headline}</h1>
        <p className="result-archetype">{archetype}</p>
        <div className="result-matchup">
          <span>{hostName}</span>
          <span aria-hidden="true">×</span>
          <span>{guestName}</span>
        </div>
      </section>

      <section className="result-stats" aria-label="Match statistics">
        <div><strong>{matches}/{completed}</strong><span>Syncs</span></div>
        <div><strong>{completed}/{totalQuestions}</strong><span>Rounds</span></div>
      </section>

      <div className="result-actions">
        <button type="button" className="secondary-button" onClick={handleShare} disabled={isGenerating || !report}>
          {isGenerating ? 'Preparing…' : 'Share result'}
        </button>
        <button type="button" className="text-button" onClick={onGoHome}>Home</button>
      </div>

      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}
