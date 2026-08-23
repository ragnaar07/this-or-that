import { useState, useId, useEffect } from 'react';
import { TigerMascot } from '../components/TigerMascot';
import { ErrorMessage } from '../components/ErrorMessage';
import { Footer } from '../components/Footer';
import { KundaliForm } from '../components/KundaliMilan/KundaliForm';
import { KundaliResultView } from '../components/KundaliMilan/KundaliResultView';
import { VedicAshtakootMandala } from '../components/KundaliMilan/VedicAshtakootMandala';
import { MindSyncWaveVisual } from '../components/KundaliMilan/MindSyncWaveVisual';
import { AstroTatvaGrid } from '../components/KundaliMilan/AstroTatvaGrid';
import { LokiMultiverseTimeline } from '../components/KundaliMilan/LokiMultiverseTimeline';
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

export function Home({ onEnterGame, onEnterLobby, onOpenAbout, onOpenHowToPlay }: HomeProps) {
  const { t, lang } = useLanguage();

  const [activeTab, setActiveTab] = useState<'create' | 'join'>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('code') || params.get('room')) {
        return 'join';
      }
    } catch {}
    return 'create';
  });

  const [kundaliReport, setKundaliReport] = useState<KundaliMilanReport | null>(null);

  const [roomCode, setRoomCode] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return (params.get('code') || params.get('room') || '').toUpperCase().slice(0, 4);
    } catch {
      return '';
    }
  });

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

  const deepPsychology = true;
  const [error, setError] = useState('');
  const [loading, setLoading] = useState<'create' | 'join' | null>(null);

  const createNameId = useId();
  const joinNameId = useId();
  const codeId = useId();

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const c = params.get('code') || params.get('room');
      if (c) {
        setRoomCode(c.toUpperCase().slice(0, 4));
        setActiveTab('join');
      }
    } catch {}
  }, []);

  function savePreferences(name: string, gen: Gender) {
    try {
      localStorage.setItem('tt_player_name', name);
      localStorage.setItem('tt_player_gender', gen);
    } catch {}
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
      title: 'SYNQ — THIS ⚡ THAT & Kundali Milan',
      text: lang === 'hi' ? 'मेरे साथ SYNQ पर THIS ⚡ THAT खेलें और कुंडली मिलान चेक करें!' : 'Play THIS ⚡ THAT and check your Kundali compatibility with me on SYNQ!',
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

    await navigator.clipboard.writeText(url);
  }

  function scrollToKundali() {
    const el = document.getElementById('home-kundali-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className="app-wrapper app-wrapper--home">
      <div className="home-super-container">

        {/* Global Distinction Top Banner */}
        <div className="home-dual-feature-banner">
          <div className="banner-badge-left">
            <span className="badge-spark">⚡</span>
            <span><strong>{lang === 'hi' ? 'मोड 1:' : 'Mode 1:'}</strong> {lang === 'hi' ? 'रियल-टाइम इंस्टिंक्ट गेम' : 'Real-time Instinct Game'}</span>
          </div>
          <span className="banner-badge-divider">•</span>
          <div className="banner-badge-right">
            <span className="badge-spark">🪐</span>
            <span><strong>{lang === 'hi' ? 'मोड 2:' : 'Mode 2:'}</strong> {lang === 'hi' ? '36-गुण वैदिक कुंडली मिलान' : '36-Gun Kundali & Matchmaking'}</span>
          </div>
        </div>
        
        {/* Main Dual-Column Side-by-Side Grid */}
        <div className="home-split-grid">
          
          {/* ============================================================
              LEFT PANEL: THIS ⚡ THAT INSTINCT MULTIPLAYER GAME
              ============================================================ */}
          <div className="home-game-panel">
            
            {/* Mode 1 Header */}
            <div className="panel-mode-header panel-mode-header--game">
              <div className="panel-mode-pill">
                <span className="mode-pill-icon">🎮</span>
                <span className="mode-pill-tag">{t.mode1Tag}</span>
              </div>
              <h2 className="panel-mode-title">{t.mode1Title}</h2>
              <p className="panel-mode-subtitle">{t.mode1Sub}</p>
            </div>

            {/* Visual: Neural Telepathy & MindSync Wave */}
            <MindSyncWaveVisual />

            {/* 3D Tiger Mascot — Living Character */}
            <TigerMascot
              mode="homepage"
              interactive={true}
              showSpeech={true}
            />

            <div className="card home-game-card">
              {/* Segmented Mode Switcher */}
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

              {/* TAB 1: CREATE ROOM */}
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

                  {/* Gender Selector Chips */}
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

                  {/* Create room button */}
                  <button
                    className="btn btn--pink"
                    onClick={handleCreate}
                    disabled={loading !== null}
                    id="create-room-btn"
                    aria-label="Create a new game room"
                    style={{ marginTop: 12 }}
                  >
                    {loading === 'create' ? (
                      <span className="spinner" style={{ width: 20, height: 20, borderWidth: 2 }} />
                    ) : (
                      t.createBtn
                    )}
                  </button>
                </div>
              )}

              {/* TAB 2: JOIN ROOM */}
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

                  {/* Gender Selector Chips */}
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

                  {/* Join room button */}
                  <button
                    className="btn btn--violet"
                    onClick={handleJoin}
                    disabled={loading !== null}
                    id="join-room-btn"
                    aria-label="Join existing game room"
                    style={{ marginTop: 12 }}
                  >
                    {loading === 'join' ? (
                      <span className="spinner" style={{ width: 20, height: 20, borderWidth: 2 }} />
                    ) : (
                      t.joinBtn
                    )}
                  </button>
                </div>
              )}

              {/* Inline error */}
              {error && <ErrorMessage message={error} />}
            </div>

            {/* Quick Link to Kundali Milan for Mobile */}
            <div className="home-mobile-kundali-jump">
              <button
                type="button"
                className="btn-kundali-jump"
                onClick={scrollToKundali}
              >
                <span>🪐 {lang === 'hi' ? 'कुंडली मैचमेकर पर जाएं' : 'Explore Kundali & Astro Matchmaker'}</span>
                <span className="jump-arrow">↓</span>
              </button>
            </div>
          </div>

          {/* ============================================================
              CENTER: LOKI SACRED TIMELINE & MULTIVERSE NEXUS CONNECTOR
              ============================================================ */}
          <LokiMultiverseTimeline />

          {/* ============================================================
              RIGHT PANEL: DEDICATED KUNDALI & ASTRO MATCHMAKER
              ============================================================ */}
          <div className="home-kundali-panel" id="home-kundali-section">
            
            {/* Mode 2 Header */}
            <div className="panel-mode-header panel-mode-header--kundali">
              <div className="panel-mode-pill panel-mode-pill--gold">
                <span className="mode-pill-icon">🪐</span>
                <span className="mode-pill-tag">{t.mode2Tag}</span>
              </div>
              <h2 className="panel-mode-title">{t.mode2Title}</h2>
              <p className="panel-mode-subtitle">{t.mode2Sub}</p>
            </div>

            {/* Visual 1: Luxury Vedic Ashtakoot 36-Gun Mandala */}
            <VedicAshtakootMandala />

            {/* Visual 2: 4 Vedic Tatvas & Elemental Compatibility Grid */}
            <AstroTatvaGrid />

            {/* Dedicated Kundali Milan Form / Result Card */}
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
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              )}
            </div>

          </div>

        </div>

        {/* Global Professional Footer */}
        <Footer
          onOpenHowToPlay={onOpenHowToPlay}
          onOpenAbout={onOpenAbout}
          onOpenKundali={scrollToKundali}
          onShareApp={handleShareApp}
        />

      </div>
    </div>
  );
}
