import { useState } from 'react';
import type { KundaliMilanReport, KootaResult } from '../../utils/kundaliEngine';
import {
  KundaliActionRow,
  KundaliStepDots,
  KundaliSwipeSurface,
  KundaliTouchTabs,
  type KundaliTouchTabItem,
} from './KundaliMobileUI';

interface KundaliResultViewProps {
  report: KundaliMilanReport;
  onReset: () => void;
  onStartGame?: () => void;
}

type KundaliReportTabId = 'kootas' | 'swabhav' | 'similarities' | 'planets' | 'doshas';

export function KundaliResultView({ report, onReset, onStartGame }: KundaliResultViewProps) {
  const [activeTab, setActiveTab] = useState<KundaliReportTabId>('kootas');
  const [copied, setCopied] = useState(false);

  const { person1, person2, totalGunas, matchPercentage, verdictTitle, verdictSubtitle, kootas, swabhavComparison, similarities, differences, planetarySynergy, doshaAnalysis, relationshipAdvice } = report;
  const doshaWarnings = [
    { id: 'mangal', icon: '🔴', label: 'Mangal', text: doshaAnalysis.manglikCheck },
    { id: 'nadi', icon: '🧬', label: 'Nadi', text: doshaAnalysis.nadiDosha },
    { id: 'bhakoot', icon: '💰', label: 'Bhakoot', text: doshaAnalysis.bhakootDosha },
  ];

  const reportTabs: KundaliTouchTabItem<KundaliReportTabId>[] = [
    { id: 'kootas', buttonId: 'km-tab-kootas', icon: '📊', title: '8 Kootas', subtitle: '36 Gun', tone: 'violet' },
    { id: 'swabhav', buttonId: 'km-tab-swabhav', icon: '🧘', title: 'Swabhav', subtitle: 'Nature', tone: 'pink' },
    { id: 'similarities', buttonId: 'km-tab-similarities', icon: '🤝', title: 'Similarities', subtitle: 'Sync', tone: 'game' },
    { id: 'planets', buttonId: 'km-tab-planets', icon: '🪐', title: 'Planets', subtitle: 'Data', tone: 'gold' },
    { id: 'doshas', buttonId: 'km-tab-doshas', icon: '🛡️', title: 'Dosha', subtitle: 'Advice', tone: 'kundali' },
  ];

  const reportSteps = reportTabs.map((tab) => ({
    id: tab.id,
    label: `${tab.title} ${tab.subtitle ?? ''}`.trim(),
  }));

  const activeTabIndex = reportTabs.findIndex((tab) => tab.id === activeTab);

  function handleResultTabChange(nextTab: KundaliReportTabId) {
    setActiveTab(nextTab);
  }

  function shiftResultTab(delta: number) {
    const nextIndex = Math.max(0, Math.min(reportTabs.length - 1, activeTabIndex + delta));
    const nextTab = reportTabs[nextIndex];
    if (nextTab && nextTab.id !== activeTab) {
      setActiveTab(nextTab.id);
    }
  }

  async function handleShare() {
    const text = `🪐 SYNQ Kundali Milan Report for ${person1.name} & ${person2.name}:\n` +
      `✨ Score: ${totalGunas}/36 Gunas (${matchPercentage}% Compatibility)\n` +
      `🌟 Verdict: ${verdictTitle}\n` +
      `🌙 Moon Signs: ${person1.name} (${person1.rashiHindi}) & ${person2.name} (${person2.rashiHindi})\n` +
      `⭐ Nakshatras: ${person1.nakshatra} & ${person2.nakshatra}\n\n` +
      `Check your full astronomical compatibility on SYNQ!`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Kundali Milan: ${person1.name} & ${person2.name}`,
          text,
          url: window.location.href,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      }
    }

    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div className="kundali-result-container fade-in">
      {/* Top Header & Reset Button */}
      <div className="kundali-result-topbar">
        <button
          type="button"
          className="btn-back-link"
          onClick={onReset}
          id="km-result-back-btn"
        >
          ← Edit Birth Details
        </button>
        <span className="kundali-report-timestamp">Astronomy Engine Verified ✨</span>
      </div>

      {/* Main Score Hero Card */}
      <div className="kundali-score-hero">
        <div className="kundali-score-glow-bg" />
        <div className="kundali-couple-names">
          <span className="name-badge">{person1.name}</span>
          <span className="heart-separator">❤️ ⚡</span>
          <span className="name-badge">{person2.name}</span>
        </div>

        {/* Circular / Large Score Badge */}
        <div className="kundali-score-gauge">
          <div className="gauge-number-wrap">
            <span className="gauge-score">{totalGunas}</span>
            <span className="gauge-total">/ 36</span>
          </div>
          <div className="gauge-label">ASHTAKOOT GUNAS</div>
          <div className="gauge-pct-badge">{matchPercentage}% COMPATIBILITY</div>
        </div>

        <div className="kundali-verdict-banner">
          <h2 className="verdict-title">{verdictTitle}</h2>
          <p className="verdict-subtitle">{verdictSubtitle}</p>
        </div>

        <div className="kundali-quick-stats">
          <div className="quick-stat-item">
            <span className="stat-icon">🌙</span>
            <span className="stat-label">{person1.name}</span>
            <span className="stat-val">{person1.rashiHindi}</span>
          </div>
          <div className="quick-stat-item">
            <span className="stat-icon">⭐</span>
            <span className="stat-label">Nakshatra</span>
            <span className="stat-val">{person1.nakshatra} & {person2.nakshatra}</span>
          </div>
          <div className="quick-stat-item">
            <span className="stat-icon">🌙</span>
            <span className="stat-label">{person2.name}</span>
            <span className="stat-val">{person2.rashiHindi}</span>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <KundaliTouchTabs
        items={reportTabs}
        activeId={activeTab}
        onChange={handleResultTabChange}
        ariaLabel="Kundali report sections"
        className="kundali-result-tabs"
        itemClassName="kundali-result-tab"
      />

      <KundaliStepDots
        items={reportSteps}
        activeId={activeTab}
        onChange={handleResultTabChange}
        ariaLabel="Kundali report section steps"
      />

      <KundaliSwipeSurface
        className="kundali-report-swipe-stage"
        ariaLabel="Kundali report details"
        onSwipeLeft={() => shiftResultTab(1)}
        onSwipeRight={() => shiftResultTab(-1)}
      >

      {/* ============================================================
          TAB 1: ASHTAKOOT 8-KOOTA BREAKDOWN
          ============================================================ */}
      {activeTab === 'kootas' && (
        <div className="kundali-tab-content fade-in">
          <div className="tab-intro-card">
            <h3>📊 Detailed Ashtakoot Milan Breakdown (Total 36 Gunas)</h3>
            <p>Vedic Jyotish & Astronomy evaluate compatibility across 8 fundamental dimensions of life:</p>
          </div>

          <div className="kootas-list">
            {kootas.map((k: KootaResult) => (
              <div key={k.id} className={`koota-card koota-card--${k.status.toLowerCase()}`}>
                <div className="koota-header">
                  <div className="koota-title-col">
                    <span className="koota-name">{k.name}</span>
                    <span className="koota-name-hi">{k.nameHindi}</span>
                  </div>
                  <div className="koota-points-badge">
                    <span className="koota-score">{k.obtainedPoints}</span>
                    <span className="koota-max">/{k.maxPoints} pts</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="koota-progress-track">
                  <div
                    className="koota-progress-fill"
                    style={{ width: `${(k.obtainedPoints / k.maxPoints) * 100}%` }}
                  />
                </div>

                <div className="koota-values-row">
                  <div className="koota-val-item">
                    <small>{person1.name}:</small> <strong>{k.groomValue}</strong>
                  </div>
                  <div className="koota-val-item">
                    <small>{person2.name}:</small> <strong>{k.brideValue}</strong>
                  </div>
                </div>

                <div className="koota-insight-box">
                  <p>💡 {k.insight}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================
          TAB 2: SWABHAV & NATURE ANALYSIS
          ============================================================ */}
      {activeTab === 'swabhav' && (
        <div className="kundali-tab-content fade-in">
          <div className="tab-intro-card">
            <h3>🧘 Dono Ka Swabhaaw & Personality Breakdown</h3>
            <p>Astrological elements, planetary lords, and Nakshatra archetypes reveal natural behavioral patterns.</p>
          </div>

          {/* Person 1 Card */}
          <div className="swabhav-profile-card">
            <div className="swabhav-card-header">
              <span className="avatar-icon">{person1.gender === 'female' ? '👩' : '👨'}</span>
              <div>
                <h4>{person1.name} Ka Swabhav</h4>
                <span className="swabhav-sub">{person1.rashiHindi} • {person1.nakshatra} ({person1.nakshatraLord}) • {person1.elementHindi}</span>
              </div>
            </div>
            <p className="swabhav-text">{swabhavComparison.person1Swabhav}</p>

            <div className="swabhav-traits-tags">
              {person1.natureTraits.map((t, idx) => (
                <span key={idx} className="swabhav-tag">⚡ {t}</span>
              ))}
            </div>

            <div className="swabhav-detail-grid">
              <div className="detail-item">
                <small>Emotional Response:</small>
                <span>{person1.emotionalStyle}</span>
              </div>
              <div className="detail-item">
                <small>Communication Tone:</small>
                <span>{person1.communicationStyle}</span>
              </div>
            </div>
          </div>

          {/* Person 2 Card */}
          <div className="swabhav-profile-card">
            <div className="swabhav-card-header">
              <span className="avatar-icon">{person2.gender === 'female' ? '👩' : '👨'}</span>
              <div>
                <h4>{person2.name} Ka Swabhav</h4>
                <span className="swabhav-sub">{person2.rashiHindi} • {person2.nakshatra} ({person2.nakshatraLord}) • {person2.elementHindi}</span>
              </div>
            </div>
            <p className="swabhav-text">{swabhavComparison.person2Swabhav}</p>

            <div className="swabhav-traits-tags">
              {person2.natureTraits.map((t, idx) => (
                <span key={idx} className="swabhav-tag swabhav-tag--pink">💖 {t}</span>
              ))}
            </div>

            <div className="swabhav-detail-grid">
              <div className="detail-item">
                <small>Emotional Response:</small>
                <span>{person2.emotionalStyle}</span>
              </div>
              <div className="detail-item">
                <small>Communication Tone:</small>
                <span>{person2.communicationStyle}</span>
              </div>
            </div>
          </div>

          {/* Swabhav Dynamic & Conflict resolution */}
          <div className="swabhav-dynamic-card">
            <h4>🤝 Mutual Dynamic & Chemistry</h4>
            <p>{swabhavComparison.dynamicAnalysis}</p>
            <div className="divider" />
            <h4>🛡️ Conflict Handling Style</h4>
            <p>{swabhavComparison.conflictResolutionStyle}</p>
            <div className="divider" />
            <h4>💫 Intimacy & Emotional Depth</h4>
            <p>{swabhavComparison.intimacyAndEmotionalBond}</p>
          </div>
        </div>
      )}

      {/* ============================================================
          TAB 3: SIMILARITIES & DIFFERENCES
          ============================================================ */}
      {activeTab === 'similarities' && (
        <div className="kundali-tab-content fade-in">
          <div className="tab-intro-card">
            <h3>🤝 Kya Similarities Hain & Kya Vibhinnata Hai</h3>
            <p>Understanding shared strengths and complementary differences builds an unbreakable partnership.</p>
          </div>

          {/* Similarities List */}
          <div className="insights-block">
            <h4 className="insights-heading green-text">✨ Deep Similarities & Common Traits</h4>
            <div className="insights-list">
              {similarities.map((s, idx) => (
                <div key={idx} className="insight-pill insight-pill--similarity">
                  <p>{s}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Differences / Growth Areas */}
          <div className="insights-block">
            <h4 className="insights-heading orange-text">⚖️ Complementary Differences & Balance</h4>
            <div className="insights-list">
              {differences.map((d, idx) => (
                <div key={idx} className="insight-pill insight-pill--difference">
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          TAB 4: PLANETARY DATA
          ============================================================ */}
      {activeTab === 'planets' && (
        <div className="kundali-tab-content fade-in">
          <div className="tab-intro-card">
            <h3>🪐 Celestial Positions & Astronomical Details</h3>
            <p>Computed using Sidereal Lahiri Ayanamsa and precise astronomical ephemeris.</p>
          </div>

          <div className="astro-table-wrapper" data-no-swipe="true">
            <table className="astro-comparison-table">
              <thead>
                <tr>
                  <th>Astronomical Factor</th>
                  <th>{person1.name}</th>
                  <th>{person2.name}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>🌙 Moon Sign (Rashi)</td>
                  <td><strong>{person1.rashiHindi}</strong></td>
                  <td><strong>{person2.rashiHindi}</strong></td>
                </tr>
                <tr>
                  <td>🪐 Moon Sign Lord</td>
                  <td>{person1.rashiLord}</td>
                  <td>{person2.rashiLord}</td>
                </tr>
                <tr>
                  <td>☀️ Sun Sign</td>
                  <td>{person1.sunSign}</td>
                  <td>{person2.sunSign}</td>
                </tr>
                <tr>
                  <td>⭐ Nakshatra</td>
                  <td>{person1.nakshatra} (Pada {person1.nakshatraPada})</td>
                  <td>{person2.nakshatra} (Pada {person2.nakshatraPada})</td>
                </tr>
                <tr>
                  <td>👑 Nakshatra Lord</td>
                  <td>{person1.nakshatraLord}</td>
                  <td>{person2.nakshatraLord}</td>
                </tr>
                <tr>
                  <td>🔥 Element (Tatva)</td>
                  <td>{person1.elementHindi}</td>
                  <td>{person2.elementHindi}</td>
                </tr>
                <tr>
                  <td>🧘 Gana</td>
                  <td>{person1.gana}</td>
                  <td>{person2.gana}</td>
                </tr>
                <tr>
                  <td>🐾 Yoni (Animal Archetype)</td>
                  <td>{person1.yoniAnimal}</td>
                  <td>{person2.yoniAnimal}</td>
                </tr>
                <tr>
                  <td>🧬 Nadi</td>
                  <td>{person1.nadiHindi}</td>
                  <td>{person2.nadiHindi}</td>
                </tr>
                <tr>
                  <td>🔴 Manglik Status</td>
                  <td><span className={person1.isManglik ? 'badge-manglik' : 'badge-normal'}>{person1.isManglik ? 'Manglik' : 'Non-Manglik'}</span></td>
                  <td><span className={person2.isManglik ? 'badge-manglik' : 'badge-normal'}>{person2.isManglik ? 'Manglik' : 'Non-Manglik'}</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="planetary-synergy-card">
            <h4>🌟 Cosmic Synergy Highlights</h4>
            <ul>
              <li><strong>Moon Friendship:</strong> {planetarySynergy.moonFriendship}</li>
              <li><strong>Element Harmony:</strong> {planetarySynergy.elementHarmony}</li>
              <li><strong>Mars Dynamic:</strong> {planetarySynergy.marsSynergy}</li>
              <li><strong>Spiritual Aura:</strong> {planetarySynergy.spiritualWavelength}</li>
            </ul>
          </div>
        </div>
      )}

      {/* ============================================================
          TAB 5: DOSHA ANALYSIS & ADVICE
          ============================================================ */}
      {activeTab === 'doshas' && (
        <div className="kundali-tab-content fade-in">
          <div className="tab-intro-card">
            <h3>🛡️ Dosha Analysis & Relationship Wisdom</h3>
            <p>Clear breakdown of traditional dosha factors with practical guidance.</p>
          </div>

          <div className="dosha-warning-chip-row" aria-label="Dosha warning summary">
            {doshaWarnings.map((warning) => (
              <div key={warning.id} className="dosha-warning-chip" title={warning.text}>
                <span className="dosha-warning-chip__label">
                  <span aria-hidden="true">{warning.icon}</span>
                  {warning.label}
                </span>
                <span className="dosha-warning-chip__text">{warning.text}</span>
              </div>
            ))}
          </div>

          <div className="remedies-card">
            <h4>✨ Astrological Guidance & Golden Rules</h4>
            <div className="advice-list">
              {relationshipAdvice.map((a, i) => (
                <div key={i} className="advice-item">
                  <p>{a}</p>
                </div>
              ))}
              {doshaAnalysis.remediesAndAdvice.map((r, i) => (
                <div key={`rem-${i}`} className="advice-item advice-item--remedy">
                  <p>{r}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      </KundaliSwipeSurface>

      {/* Bottom Action Footer */}
      <div className="kundali-result-footer">
        <KundaliActionRow>
          <button
            type="button"
            className="btn btn--pink"
            onClick={handleShare}
            id="km-share-btn"
          >
            {copied ? '✅ COPIED TO CLIPBOARD!' : '📤 SHARE KUNDALI MATCH'}
          </button>
        </KundaliActionRow>

        <KundaliActionRow>
          <button
            type="button"
            className="btn btn--outline"
            onClick={onReset}
            id="km-recalculate-btn"
          >
            🔄 NAYA KUNDALI MILAN KAREIN
          </button>
        </KundaliActionRow>

        {onStartGame && (
          <KundaliActionRow>
            <button
              type="button"
              className="btn btn--violet"
              onClick={onStartGame}
              id="km-play-game-btn"
            >
              🎮 PLAY THIS ⚡ THAT TOGETHER (TEST SYNC!)
            </button>
          </KundaliActionRow>
        )}
      </div>
    </div>
  );
}
