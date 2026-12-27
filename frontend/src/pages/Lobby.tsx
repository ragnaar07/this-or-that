import { useEffect, useRef, useState } from 'react';
import type { PlayerSession, RoomState } from '../types/game';
import { api } from '../services/api';
import { usePolling } from '../hooks/usePolling';

interface LobbyProps {
  session: PlayerSession;
  onGameStart: (room: RoomState) => void;
  onCancel: () => void;
}

export function Lobby({ session, onGameStart, onCancel }: LobbyProps) {
  const [pollingConflictError, setPollingConflictError] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');
  const [connectedRoom, setConnectedRoom] = useState<RoomState | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
  }, []);

  usePolling(
    async () => {
      const res = await api.pollRoom(session.roomCode, session.playerId, session.sessionId);
      if (res.error) {
        if (res.status === 409) setPollingConflictError(res.error);
        return;
      }
      setPollingConflictError(null);
      if (res.room && res.room.status === 'PLAYING' && transitionTimerRef.current === null) {
        setConnectedRoom(res.room);
        transitionTimerRef.current = window.setTimeout(() => onGameStart(res.room as RoomState), 900);
      }
    },
    700,
    !pollingConflictError && transitionTimerRef.current === null
  );

  async function handleCancel() {
    await api.leaveRoom(session.roomCode, session.playerId, session.sessionId);
    onCancel();
  }

  function copyFallback(url: string) {
    const textarea = document.createElement('textarea');
    textarea.value = url;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }

  async function handleCopy() {
    const url = `${window.location.origin}?code=${session.roomCode}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        copyFallback(url);
      }
    } catch {
      copyFallback(url);
    }
    setCopyStatus('copied');
    window.setTimeout(() => setCopyStatus('idle'), 1800);
  }

  const joined = Boolean(connectedRoom?.guestPlayerName);

  return (
    <main className="lobby-screen">
      <header className="synq-topbar">
        <div className="brand-lockup">
          <span className="brand-mark">S</span>
          <span>SYNQ</span>
        </div>
        <button type="button" className="text-button" onClick={handleCancel}>Cancel</button>
      </header>

      <section className="lobby-content">
        <div className="lobby-content__copy">
          <button type="button" className="lobby-code" onClick={handleCopy} aria-label={`Copy room code ${session.roomCode}`}>
            <span>Room code</span>
            <strong>{session.roomCode}</strong>
            <small>{copyStatus === 'copied' ? 'Copied to clipboard' : 'Tap to copy invite'}</small>
          </button>

          <div className="lobby-actions">
            <button type="button" className="primary-button" onClick={handleCopy}>
              {copyStatus === 'copied' ? 'Invite copied' : 'Copy invite'}
              <span aria-hidden="true">→</span>
            </button>
            <a
              className="secondary-button"
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Play THIS OR THAT with me — a free live game for friends and couples. Room code: ${session.roomCode} → ${window.location.origin}?code=${session.roomCode}`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className={`lobby-status ${joined ? 'is-ready' : ''}`} aria-live="polite">
          <span className="lobby-status__pulse" aria-hidden="true" />
          <div>
            <strong>{joined ? 'Both minds connected' : 'Waiting for player two'}</strong>
            <small>{joined ? 'The match will begin automatically' : 'Keep this page open'}</small>
          </div>
        </div>
      </section>

      {pollingConflictError && (
        <div className="modal-overlay" role="alertdialog" aria-modal="true" aria-labelledby="lobby-conflict-title">
          <div className="modal-card">
            <h2 id="lobby-conflict-title">Room open in another tab</h2>
            <p>{pollingConflictError}</p>
            <button type="button" className="primary-button" onClick={() => setPollingConflictError(null)}>
              Retry this tab
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
