import { useEffect, useId, useState } from 'react';
import { ErrorMessage } from '../components/ErrorMessage';
import { Footer } from '../components/Footer';
import { KundaliForm } from '../components/KundaliMilan/KundaliForm';
import { KundaliResultView } from '../components/KundaliMilan/KundaliResultView';
import { VedicAshtakootMandala } from '../components/KundaliMilan/VedicAshtakootMandala';
import { MindSyncWaveVisual } from '../components/KundaliMilan/MindSyncWaveVisual';
import { AstroTatvaGrid } from '../components/KundaliMilan/AstroTatvaGrid';
import { SynqLogo } from '../components/SynqLogo';
import { TigerMascot } from '../components/TigerMascot';
import { useLanguage } from '../context/LanguageContext';
import type { KundaliMilanReport } from '../utils/kundaliEngine';
import { api } from '../services/api';
import type { PlayerSession, RoomState, Gender } from '../types/game';

interface HomeProps {
  onEnterGame: (session: PlayerSession, room: RoomState) => void;
  onEnterLobby: (session: PlayerSession) => void;
  onOpenAbout: () => void;
  onOpenHowToPlay: () => void;
}

type HomeFlow = 'entry' | 'game' | 'kundali';

function getInitialRoomCode() {
  try {
    const params = new URLSearchParams(window.location.search);
    return (params.get('code') || params.get('room') || '').toUpperCase().slice(0, 4);
  } catch {
    return '';
  }
}

export function Home({ onEnterGame, onEnterLobby, onOpenAbout, onOpenHowToPlay }: HomeProps) {
  const { t, lang, toggleLang } = useLanguage();
  const initialRoomCode = getInitialRoomCode();

  const [flow, setFlow] = useState<HomeFlow>(initialRoomCode ? 'game' : 'entry');
  const [activeTab, setActiveTab] = useState<'create' | 'join'>(initialRoomCode ? 'join' : 'create');
  const [kundaliReport, setKundaliReport] = useState<KundaliMilanReport | null>(null);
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
      const g = localStorage.getItem('tt_player_gender');
      return (g === 'male' || g === 'female' || g === 'other') ? g : 'male';
    } catch {
      return 'male';
    }
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState<'create' | 'join' | null>(null);

  const createNameId = useId();
  const joinNameId = useId();
  const codeId = useId();
  const deepPsychology = true;

  useEffect(() => {
    const code = getInitialRoomCode();
    if (code) {
      setRoomCode(code);
      setActiveTab('join');
      setFlow('game');
    }
  }, []);

  function savePreferences(name: string, gen: Gender) {
    try {
      localStorage.setItem('tt_player_name', name);
      localStorage.setItem('tt_player_gender', gen);
    } catch {}
  }

  function openGameFlow() {
    setFlow('game');
    setError('');
  }

  function openKundaliFlow() {
    setFlow('kundali');
    setError('');
  }

  function backToEntry() {
    setFlow('entry');
    setError('');
  }

  async function handleCreate() {
    setError('');
    const name = playerName.trim();
    if (!name) {
      setError(lang === 'hi' ? 'कृपया पहले अपना नाम दर्ज करें।' : 'PLEASE ENTER YOUR NAME FIRST.');
      return;
    }
    if (name.length > 20) {
      setError(lang === 'hi' ? 'नाम 20 अक्षरों से अधिक नहीं हो सकता।' : 'NAME CANNOT EXCEED 20 CHARACTERS.');
      return;
    }

    savePreferences(name, gender);
    setLoading('create');
    try {
      const res = await api.createRoom(name, gender, deepPsychology, 20, 'INDIA', 'fun');
      if (res.error || !res.room || !res.playerId) {
        setError(res.error ?? 'Could not create room. Try again.');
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
    setError('');
    const code = roomCode.trim().toUpperCase();
    if (!code || code.length !== 4) {
      setError(lang === 'hi' ? '4 अक्षरों का सही रूम कोड दर्ज करें।' : 'ENTER A 4-LETTER ROOM CODE.');
      return;
    }

    const name = playerName.trim();
    if (!name) {
      setError(lang === 'hi' ? 'कृपया पहले अपना नाम दर्ज करें।' : 'PLEASE ENTER YOUR NAME FIRST.');
      return;
    }
    if (name.length > 20) {
      setError(lang === 'hi' ? 'नाम 20 अक्षरों से अधिक नहीं हो सकता।' : 'NAME CANNOT EXCEED 20 CHARACTERS.');
      return;
    }

    savePreferences(name, gender);
    setLoading('join');
    try {
      const res = await api.joinRoom(code, name, gender);
      if (res.error || !res.room || !res.playerId) {
        setError(res.error ?? 'Could not join room. Check code & try again.');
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

  async function handleShareApp() {
    const url = window.location.origin;
    const payload = {
      title: 'SYNQ - THIS THAT & Kundali Milan',
      text: lang === 'hi'
        ? 'मेरे साथ SYNQ पर THIS THAT खेलें और कुंडली मिलान चेक करें!'
        : 'Play THIS THAT and check your Kundali compatibility with me on SYNQ!',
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

  if (flow === 'entry') {
    return (
      <main className="home-entry-screen" aria-label="SYNQ home">
        <header className="home-entry-header">
          <SynqLogo size="sm" showText={true} />
          <button
            type="button"
            className="home-entry-language-btn"
            onClick={toggleLang}
            aria-label={lang === 'en' ? 'Switch to Hindi' : 'Switch to English'}
            id="home-entry-language-toggle"
          >
            <span aria-hidden="true">🌐</span>
            <span>{lang === 'en' ? 'हिन्दी' : 'English'}</span>
          </button>
        </header>

        <section className="home-entry-card-stack" aria-label="Choose mode">
          <button
            type="button"
            className="home-entry-mode-card home-entry-mode-card--game"
            onClick={openGameFlow}
            id="home-enter-game"
          >
            <span className="home-entry-card-icon" aria-hidden="true">⚡</span>
            <span className="home-entry-card-eyebrow">
              {lang === 'hi' ? 'लाइव इंस्टिंक्ट गेम' : 'LIVE INSTINCT GAME'}
            </span>
            <span className="home-entry-card-title">This or That</span>
            <span className="home-entry-card-caption">
              {lang === 'hi' ? 'फटाफट choices, instant sync' : 'Fast choices, instant sync'}
            </span>
          </button>
          <button
            type="button"
            className="home-entry-mode-card home-entry-mode-card--kundali"
            onClick={openKundaliFlow}
            id="home-enter-kundli"
          >
            <span className="home-entry-card-icon" aria-hidden="true">🪐</span>
            <span className="home-entry-card-eyebrow">
              {lang === 'hi' ? '36-गुण वैदिक सिंक' : '36-GUN VEDIC SYNC'}
            </span>
            <span className="home-entry-card-title">Kundali</span>
            <span className="home-entry-card-caption">
              {lang === 'hi' ? 'Birth details se match score' : 'Birth details to match score'}
            </span>
          </button>
        </section>

        <nav className="home-entry-actions" aria-label="Home quick links">
          <button
            type="button"
            className="home-entry-action-btn home-entry-action-btn--game"
            onClick={onOpenHowToPlay}
            id="home-entry-how-to-play"
          >
            {t.navHowToPlay}
          </button>
          <button
            type="button"
            className="home-entry-action-btn home-entry-action-btn--about"
            onClick={onOpenAbout}
            id="home-entry-about"
          >
            {t.navAboutUs}
          </button>
          <button
            type="button"
            className="home-entry-action-btn home-entry-action-btn--kundali"
            onClick={openKundaliFlow}
            id="home-entry-kundali"
          >
            🪐 {t.kundaliTitle}
          </button>
          <button
            type="button"
            className="home-entry-action-btn home-entry-action-btn--share"
            onClick={handleShareApp}
            id="home-entry-share"
          >
            🔗 {lang === 'hi' ? 'ऐप शेयर करें' : 'Share App'}
          </button>
        </nav>
      </main>
    );
  }

  return (
    <div className="app-wrapper app-wrapper--home app-wrapper--home-flow">
      <div className="home-super-container home-flow-container">
        <header className="home-flow-header">
          <button type="button" className="home-flow-back-btn" onClick={backToEntry}>
            {lang === 'hi' ? '← मोड चुनें' : '← Choose Mode'}
          </button>
          <div className="home-flow-header-actions">
            <SynqLogo size="sm" showText={true} />
            <button
              type="button"
              className="home-flow-language-btn"
              onClick={toggleLang}
              aria-label={lang === 'en' ? 'Switch to Hindi' : 'Switch to English'}
              id="home-flow-language-toggle"
            >
              <span aria-hidden="true">🌐</span>
              <span>{lang === 'en' ? 'हिन्दी' : 'EN'}</span>
            </button>
          </div>
        </header>

        {flow === 'game' && (
          <section className="home-game-panel" aria-label="This or That game setup">
            <div className="panel-mode-header panel-mode-header--game">
              <div className="panel-mode-pill">
                <span className="mode-pill-icon">🎮</span>
                <span className="mode-pill-tag">{t.mode1Tag}</span>
              </div>
              <h2 className="panel-mode-title">{t.mode1Title}</h2>
              <p className="panel-mode-subtitle">{t.mode1Sub}</p>
            </div>

            <MindSyncWaveVisual />

            <TigerMascot
              mode="homepage"
              interactive={true}
              showSpeech={true}
            />

            <div className="card home-game-card">
              <div className="home-mode-tabs" role="tablist">
                <button
                  type="button"
                  className={`home-mode-tab ${activeTab === 'create' ? 'active' : ''}`}
                  onClick={() => { setActiveTab('create'); setError(''); }}
                  role="tab"
                  aria-selected={activeTab === 'create'}
                  id="tab-create-room"
                >
                  {t.tabCreate}
                </button>
                <button
                  type="button"
                  className={`home-mode-tab ${activeTab === 'join' ? 'active' : ''}`}
                  onClick={() => { setActiveTab('join'); setError(''); }}
                  role="tab"
                  aria-selected={activeTab === 'join'}
                  id="tab-join-room"
                >
                  {t.tabJoin}
                </button>
              </div>

              {activeTab === 'create' && (
                <div className="home-tab-pane">
                  <div className="input-group">
                    <div className="input-label-row">
                      <label className="input-label" htmlFor={createNameId}>
                        {t.yourNameLabel}
                      </label>
                      <span className="input-hint">{t.nicknameHint}</span>
                    </div>
                    <input
                      id={createNameId}
                      className="input-field"
                      type="text"
                      placeholder={t.yourNamePlaceholder}
                      maxLength={20}
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                      autoComplete="off"
                      aria-label="Your player name"
                    />
                  </div>

                  <div className="gender-selector-group">
                    <div className="gender-label">{t.genderLabel}</div>
                    <div className="gender-chips">
                      <button
                        type="button"
                        className={`gender-chip ${gender === 'male' ? 'active' : ''}`}
                        onClick={() => setGender('male')}
                        id="gender-male-btn"
                      >
                        {t.genderMale}
                      </button>
                      <button
                        type="button"
                        className={`gender-chip ${gender === 'female' ? 'active' : ''}`}
                        onClick={() => setGender('female')}
                        id="gender-female-btn"
                      >
                        {t.genderFemale}
                      </button>
                      <button
                        type="button"
                        className={`gender-chip ${gender === 'other' ? 'active' : ''}`}
                        onClick={() => setGender('other')}
                        id="gender-other-btn"
                      >
                        {t.genderOther}
                      </button>
                    </div>
                  </div>

                  <button
                    className="btn btn--pink"
                    onClick={handleCreate}
                    disabled={loading !== null}
                    id="create-room-btn"
                    aria-label="Create a new game room"
                  >
                    {loading === 'create' ? (
                      <span className="spinner" style={{ width: 20, height: 20, borderWidth: 2 }} />
                    ) : (
                      t.createBtn
                    )}
                  </button>
                </div>
              )}

              {activeTab === 'join' && (
                <div className="home-tab-pane">
                  <div className="input-group">
                    <div className="input-label-row">
                      <label className="input-label" htmlFor={codeId}>
                        {t.roomCodeLabel}
                      </label>
                      <span className="input-hint">{t.roomCodeHint}</span>
                    </div>
                    <input
                      id={codeId}
                      className="input-field code-input"
                      type="text"
                      placeholder="XXXX"
                      maxLength={4}
                      value={roomCode}
                      onChange={(e) => setRoomCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                      onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
                      autoComplete="off"
                      aria-label="4-character room code"
                      spellCheck={false}
                      autoFocus={Boolean(roomCode.length === 0)}
                    />
                  </div>

                  <div className="input-group">
                    <div className="input-label-row">
                      <label className="input-label" htmlFor={joinNameId}>
                        {t.yourNameLabel}
                      </label>
                      <span className="input-hint">{t.nicknameHint}</span>
                    </div>
                    <input
                      id={joinNameId}
                      className="input-field"
                      type="text"
                      placeholder={t.yourNamePlaceholder}
                      maxLength={20}
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
                      autoComplete="off"
                      aria-label="Your player name"
                    />
                  </div>

                  <div className="gender-selector-group">
                    <div className="gender-label">{t.genderLabel}</div>
                    <div className="gender-chips">
                      <button
                        type="button"
                        className={`gender-chip ${gender === 'male' ? 'active' : ''}`}
                        onClick={() => setGender('male')}
                        id="join-gender-male-btn"
                      >
                        {t.genderMale}
                      </button>
                      <button
                        type="button"
                        className={`gender-chip ${gender === 'female' ? 'active' : ''}`}
                        onClick={() => setGender('female')}
                        id="join-gender-female-btn"
                      >
                        {t.genderFemale}
                      </button>
                      <button
                        type="button"
                        className={`gender-chip ${gender === 'other' ? 'active' : ''}`}
                        onClick={() => setGender('other')}
                        id="join-gender-other-btn"
                      >
                        {t.genderOther}
                      </button>
                    </div>
                  </div>

                  <button
                    className="btn btn--violet"
                    onClick={handleJoin}
                    disabled={loading !== null}
                    id="join-room-btn"
                    aria-label="Join existing game room"
                  >
                    {loading === 'join' ? (
                      <span className="spinner" style={{ width: 20, height: 20, borderWidth: 2 }} />
                    ) : (
                      t.joinBtn
                    )}
                  </button>
                </div>
              )}

              {error && <ErrorMessage message={error} />}
            </div>
          </section>
        )}

        {flow === 'kundali' && (
          <section className="home-kundali-panel" aria-label="Kundli matching">
            <div className="panel-mode-header panel-mode-header--kundali">
              <div className="panel-mode-pill panel-mode-pill--gold">
                <span className="mode-pill-icon">🪐</span>
                <span className="mode-pill-tag">{t.mode2Tag}</span>
              </div>
              <h2 className="panel-mode-title">{t.mode2Title}</h2>
              <p className="panel-mode-subtitle">{t.mode2Sub}</p>
            </div>

            <VedicAshtakootMandala />
            <AstroTatvaGrid />

            <div className="card home-kundali-card">
              <div className="kundali-card-top-title">
                <div className="title-with-pill">
                  <span className="title-astro-icon">🪐</span>
                  <h3 className="title-text">{t.kundaliTitle}</h3>
                </div>
                <span className="kundali-verified-badge">{t.kundaliVerified}</span>
              </div>

              {!kundaliReport ? (
                <KundaliForm onMatchCalculated={(report) => setKundaliReport(report)} />
              ) : (
                <KundaliResultView
                  report={kundaliReport}
                  onReset={() => setKundaliReport(null)}
                  onStartGame={() => {
                    setKundaliReport(null);
                    openGameFlow();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              )}
            </div>
          </section>
        )}

        <Footer
          onOpenHowToPlay={onOpenHowToPlay}
          onOpenAbout={onOpenAbout}
          onOpenKundali={openKundaliFlow}
          onShareApp={handleShareApp}
        />
      </div>
    </div>
  );
}
