import { useEffect, useRef, useState } from 'react';
import type { PlayerSession, RoomState } from '../types/game';
import { api } from '../services/api';
import { usePolling } from '../hooks/usePolling';
import { TigerMascot } from '../components/TigerMascot';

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

  // Poll for guest joining — when status changes to PLAYING, enter game
  usePolling(
    async () => {
      const res = await api.pollRoom(session.roomCode, session.playerId, session.sessionId);
      if (res.error) {
        if (res.status === 409) {
          setPollingConflictError(res.error);
        }
        return;
      }

      setPollingConflictError(null);
      if (res.room && res.room.status === 'PLAYING' && transitionTimerRef.current === null) {
        setConnectedRoom(res.room);
        transitionTimerRef.current = window.setTimeout(() => {
          onGameStart(res.room as RoomState);
        }, 950);
      }
    },
    700,
    !pollingConflictError && transitionTimerRef.current === null
  );

  async function handleCancel() {
    await api.leaveRoom(session.roomCode, session.playerId, session.sessionId);
    onCancel();
  }

  function copyInviteFallback(url: string) {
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

  async function handleCopyInvite() {
    const url = `${window.location.origin}?code=${session.roomCode}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        copyInviteFallback(url);
      }
    } catch {
      copyInviteFallback(url);
    }
    setCopyStatus('copied');
    window.setTimeout(() => setCopyStatus('idle'), 1800);
  }

  return (
    <div className="app-wrapper">
      {pollingConflictError && (
        <div className="synq-session-conflict-overlay" role="alertdialog" aria-modal="true" aria-labelledby="lobby-session-conflict-title">
          <div className="synq-session-conflict-card">
            <div className="synq-session-conflict-title" id="lobby-session-conflict-title">
              Room open in another tab
            </div>
            <p>{pollingConflictError}</p>
            <div className="synq-session-conflict-actions">
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => setPollingConflictError(null)}
              >
                RETRY THIS TAB
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="screen lobby-screen">
        {/* Mascot in Lobby */}
        <div className="lobby-mascot-container">
          <TigerMascot
            mood="waiting"
            position="lobby"
            size="md"
            showSpeech={true}
          />
        </div>

        {/* Lobby ticket */}
        <div className="lobby-ticket">
          <div className="ticket-label">YOUR ROOM</div>
          <button
            type="button"
            className="ticket-code ticket-code--copy"
            aria-label={`Copy room code: ${session.roomCode.split('').join(' ')}`}
            onClick={handleCopyInvite}
          >
            {session.roomCode}
          </button>
          <div className={`lobby-copy-toast ${copyStatus === 'copied' ? 'is-visible' : ''}`} role="status" aria-live="polite">
            Invite copied
          </div>

          <div className="lobby-player-slots" aria-live="polite">
            <div className="lobby-player-slot lobby-player-slot--host is-connected">
              <span className="lobby-player-avatar" aria-hidden="true">
                {session.gender === 'female' ? '👩' : session.gender === 'male' ? '👨' : '⚡'}
              </span>
              <span className="lobby-player-slot-copy">
                <strong>{session.playerName || 'Player 1'}</strong>
                <small>HOST CONNECTED</small>
              </span>
            </div>

            <div className={`lobby-player-slot lobby-player-slot--guest ${connectedRoom?.guestPlayerName ? 'is-connected is-joining' : ''}`}>
              <span className="lobby-player-avatar" aria-hidden="true">
                {connectedRoom?.guestGender === 'female' ? '👩' : connectedRoom?.guestGender === 'male' ? '👨' : '＋'}
              </span>
              <span className="lobby-player-slot-copy">
                <strong>{connectedRoom?.guestPlayerName || 'Player 2'}</strong>
                <small>{connectedRoom?.guestPlayerName ? 'JOINED. STARTING...' : 'WAITING TO JOIN'}</small>
              </span>
            </div>
          </div>

          <div className="ticket-waiting">
            <div className={`ticket-dot ${connectedRoom?.guestPlayerName ? 'ticket-dot--connected' : ''}`} aria-hidden="true" />
            {connectedRoom?.guestPlayerName ? 'PLAYER 2 CONNECTED!' : 'WAITING FOR PLAYER 2…'}
          </div>
        </div>

        {/* Share Buttons */}
        <div className="lobby-actions">
          <button
            className="btn btn--pink lobby-action-btn"
            onClick={handleCopyInvite}
            id="copy-invite-link-btn"
          >
            {copyStatus === 'copied' ? 'COPIED' : '📋 COPY INVITE LINK'}
          </button>
          <a
            className="btn btn--whatsapp lobby-action-btn"
            href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Play THIS ⚡ THAT with me! Room Code: ${session.roomCode} 👉 ${window.location.origin}?code=${session.roomCode}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            id="whatsapp-invite-btn"
          >
            💬 INVITE ON WHATSAPP
          </a>
        </div>

        {/* Cancel */}
        <button
          className="btn btn--ghost lobby-cancel-btn"
          onClick={handleCancel}
          id="cancel-lobby-btn"
          aria-label="Cancel and return home"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
