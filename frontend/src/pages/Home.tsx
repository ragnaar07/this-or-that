import { useEffect, useId, useState } from 'react';
import { ErrorMessage } from '../components/ErrorMessage';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import type { Gender, PlayerSession, RoomState } from '../types/game';

interface HomeProps {
  onEnterGame: (session: PlayerSession, room: RoomState) => void;
  onEnterLobby: (session: PlayerSession) => void;
  onOpenAbout: () => void;
  onOpenHowToPlay: () => void;
}

type HomeMode = 'create' | 'join';

function getInitialRoomCode() {
  try {
    const params = new URLSearchParams(window.location.search);
    return (params.get('code') || params.get('room') || '').toUpperCase().slice(0, 4);
  } catch {
    return '';
  }
}

export function Home({ onEnterGame, onEnterLobby, onOpenAbout, onOpenHowToPlay }: HomeProps) {
  const { lang, toggleLang } = useLanguage();
  const initialRoomCode = getInitialRoomCode();
  const [flow, setFlow] = useState<'entry' | 'setup'>(initialRoomCode ? 'setup' : 'entry');
  const [mode, setMode] = useState<HomeMode>(initialRoomCode ? 'join' : 'create');
  const [roomCode, setRoomCode] = useState(initialRoomCode);
  const [playerName, setPlayerName] = useState(() => {
    try {
      return localStorage.getItem('tt_player_name') || '';
    } catch {
      return '';
    }
  });
  const [gender, setGender] = useState<Gender>(() => {
    try {
      const saved = localStorage.getItem('tt_player_gender');
      return saved === 'male' || saved === 'female' || saved === 'other' ? saved : 'other';
    } catch {
      return 'other';
    }
  });
  const [includeAdult, setIncludeAdult] = useState(() => {
    try {
      return localStorage.getItem('tt_include_adult') === 'true';
    } catch {
      return false;
    }
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState<'create' | 'join' | null>(null);

  const nameId = useId();
  const codeId = useId();

  useEffect(() => {
    const code = getInitialRoomCode();
    if (code) {
      setRoomCode(code);
      setMode('join');
      setFlow('setup');
    }
  }, []);

  function openSetup(nextMode: HomeMode) {
    setMode(nextMode);
    setFlow('setup');
    setError('');
  }

  function savePreferences(name: string, selectedGender: Gender) {
    try {
      localStorage.setItem('tt_player_name', name);
      localStorage.setItem('tt_player_gender', selectedGender);
      localStorage.setItem('tt_include_adult', String(includeAdult));
    } catch {}
  }

  async function handleCreate() {
    const name = playerName.trim();
    setError('');
    if (!name) {
      setError(lang === 'hi' ? 'अपना नाम दर्ज करें।' : 'Enter your name.');
      return;
    }
    if (name.length > 20) {
      setError(lang === 'hi' ? 'नाम 20 अक्षरों से छोटा रखें।' : 'Keep your name under 20 characters.');
      return;
    }

    savePreferences(name, gender);
    setLoading('create');
    try {
      const res = await api.createRoom(name, gender, true, 20, 'INDIA', 'fun', includeAdult);
      if (res.error || !res.room || !res.playerId) {
        setError(res.error ?? 'Could not create a room.');
        return;
      }
      onEnterLobby({
        playerId: res.playerId,
        sessionId: res.sessionId || api.getClientSessionId(),
        role: 'host',
        roomCode: res.room.code,
        playerName: name,
        gender,
      });
    } finally {
      setLoading(null);
    }
  }

  async function handleJoin() {
    const name = playerName.trim();
    const code = roomCode.trim().toUpperCase();
    setError('');
    if (code.length !== 4) {
      setError(lang === 'hi' ? '4 अक्षरों का रूम कोड डालें।' : 'Enter a 4-character room code.');
      return;
    }

    if (!name) {
      setError(lang === 'hi' ? 'अपना नाम दर्ज करें।' : 'Enter your name.');
      return;
    }

    savePreferences(name, gender);
    setLoading('join');
    try {
      const res = await api.joinRoom(code, name, gender);
      if (res.error || !res.room || !res.playerId) {
        setError(res.error ?? 'Could not join this room.');
        return;
      }
      onEnterGame({
        playerId: res.playerId,
        sessionId: res.sessionId || api.getClientSessionId(),
        role: 'guest',
        roomCode: res.room.code,
        playerName: name,
        gender,
      }, res.room);
    } finally {
      setLoading(null);
    }
  }

  async function handleShare() {
    const url = window.location.origin;
    const payload = {
      title: 'THIS OR THAT — Free Online Game',
      text: lang === 'hi'
        ? 'THIS OR THAT खेलें — दोस्तों या पार्टनर के साथ लाइव माइंड-मैचिंग गेम!'
        : 'Play THIS OR THAT — a live mind-matching game for friends and couples!',
      url,
    };
    if (navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {}
  }

  return (
    <main className={`synq-home synq-home--${flow}`}>
      <header className="synq-topbar">
        <button type="button" className="brand-lockup" onClick={() => setFlow('entry')} aria-label="SYNQ home">
          <span className="brand-mark">S</span>
          <span>SYNQ</span>
        </button>
        <button
          type="button"
          className="language-pill"
          onClick={toggleLang}
          aria-label={lang === 'en' ? 'Switch to Hindi' : 'Switch to English'}
        >
          {lang === 'en' ? 'हिन्दी' : 'EN'}
        </button>
      </header>

      <section className={`home-hero home-hero--${flow}`} aria-label="SYNQ game">
        <div className="seo-home-copy">
          <h1>THIS OR THAT — Free Online Game for Friends & Couples</h1>
          <p>
            Play live This or That questions with a friend or partner. Create a private room,
            answer the same choices, and see how closely your minds match.
          </p>
        </div>
        {flow === 'entry' && (
          <div className="home-hero__copy">
            <h1 className="home-game-title">
              <span>THIS</span>
              <span className="home-game-title__or">OR</span>
              <span>THAT</span>
            </h1>
            <div className="home-actions">
              <button type="button" className="primary-button" onClick={() => openSetup('create')} id="home-create-room">
                Create a room
                <span aria-hidden="true">→</span>
              </button>
              <button type="button" className="secondary-button" onClick={() => openSetup('join')} id="home-join-room">
                Join a room
              </button>
            </div>
          </div>
        )}

        {flow === 'setup' && (
          <div className="home-hero__visual">
            <div className="setup-panel">
            <div className="setup-heading">
              <div>
                <span className="eyebrow">{mode === 'create' ? 'New signal' : 'Enter a signal'}</span>
                <h2>{mode === 'create' ? 'Create a room' : 'Join a room'}</h2>
              </div>
              <button type="button" className="text-button" onClick={() => setFlow('entry')}>
                Back
              </button>
            </div>

            {mode === 'join' && (
              <label className="field" htmlFor={codeId}>
                <span>Room code</span>
                <input
                  id={codeId}
                  className="code-field"
                  value={roomCode}
                  onChange={(event) => setRoomCode(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4))}
                  placeholder="XXXX"
                  maxLength={4}
                  autoComplete="off"
                  autoFocus
                />
              </label>
            )}

            <label className="field" htmlFor={nameId}>
              <span>Your name</span>
              <input
                id={nameId}
                value={playerName}
                onChange={(event) => setPlayerName(event.target.value)}
                placeholder="Your name"
                maxLength={20}
                autoComplete="off"
              />
            </label>

            <div className="gender-selector" aria-label="Choose gender">
              {(['male', 'female', 'other'] as Gender[]).map((option) => (
                <button
                  type="button"
                  key={option}
                  className={`gender-option ${gender === option ? 'is-active' : ''}`}
                  onClick={() => setGender(option)}
                  aria-pressed={gender === option}
                >
                  {option === 'male' ? 'Male' : option === 'female' ? 'Female' : 'Other'}
                </button>
              ))}
            </div>

            {mode === 'create' && (
              <label className="adult-toggle">
                <span>
                  <strong>18+ questions</strong>
                  <small>Hot, wild, late-night, non-explicit content</small>
                </span>
                <input
                  type="checkbox"
                  checked={includeAdult}
                  onChange={(event) => setIncludeAdult(event.target.checked)}
                />
                <span className="switch" aria-hidden="true" />
              </label>
            )}

            {error && <ErrorMessage message={error} />}

            <button
              type="button"
              className="primary-button"
              onClick={mode === 'create' ? handleCreate : handleJoin}
              disabled={loading !== null}
            >
              {loading ? 'Connecting…' : mode === 'create' ? 'Create room' : 'Join room'}
              {!loading && <span aria-hidden="true">→</span>}
            </button>
            </div>
          </div>
        )}
      </section>

      <footer className="home-footer">
        <button type="button" onClick={onOpenHowToPlay}>How to play</button>
        <button type="button" onClick={onOpenAbout}>About</button>
        <button type="button" onClick={handleShare}>Share SYNQ</button>
      </footer>

    </main>
  );
}
