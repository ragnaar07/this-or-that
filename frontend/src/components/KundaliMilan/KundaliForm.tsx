import { useState, useEffect, useRef } from 'react';
import {
  findMatchingCities,
  searchLocationsOnline,
  POPULAR_CITIES,
  type CityLocation,
} from './CityDatabase';
import {
  type BirthDetails,
  type AstroProfile,
  type KundaliMilanReport,
  calculateAstroProfile,
  calculateAshtakootMilan,
} from '../../utils/kundaliEngine';
import { ErrorMessage } from '../ErrorMessage';
import { useLanguage } from '../../context/LanguageContext';

interface KundaliFormProps {
  onMatchCalculated: (report: KundaliMilanReport) => void;
}

export function KundaliForm({ onMatchCalculated }: KundaliFormProps) {
  const { t, lang } = useLanguage();
  const [activePerson, setActivePerson] = useState<'p1' | 'p2'>('p1');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Person 1 State (Visitor / You)
  const [p1Name, setP1Name] = useState(() => localStorage.getItem('km_p1_name') || localStorage.getItem('tt_player_name') || '');
  const [p1Gender, setP1Gender] = useState<'male' | 'female' | 'other'>(() => {
    const g = localStorage.getItem('km_p1_gender') || localStorage.getItem('tt_player_gender');
    return g === 'male' || g === 'female' || g === 'other' ? g : 'male';
  });
  const [p1Dob, setP1Dob] = useState(() => localStorage.getItem('km_p1_dob') || '1998-05-15');
  const [p1Tob, setP1Tob] = useState(() => localStorage.getItem('km_p1_tob') || '12:30');
  const [p1City, setP1City] = useState<CityLocation>(() => {
    try {
      const saved = localStorage.getItem('km_p1_city');
      if (saved) return JSON.parse(saved);
    } catch {}
    return POPULAR_CITIES[0]; // New Delhi
  });
  const [p1CityQuery, setP1CityQuery] = useState(
    p1City.tehsil ? `${p1City.name} (Tehsil: ${p1City.tehsil}, Dist: ${p1City.district})` : p1City.name
  );
  const [p1CityResults, setP1CityResults] = useState<CityLocation[]>([]);
  const [p1ShowCityDropdown, setP1ShowCityDropdown] = useState(false);
  const [p1Searching, setP1Searching] = useState(false);

  // Person 2 State (Partner)
  const [p2Name, setP2Name] = useState(() => localStorage.getItem('km_p2_name') || '');
  const [p2Gender, setP2Gender] = useState<'male' | 'female' | 'other'>(() => {
    const g = localStorage.getItem('km_p2_gender');
    return g === 'male' || g === 'female' || g === 'other' ? g : 'female';
  });
  const [p2Dob, setP2Dob] = useState(() => localStorage.getItem('km_p2_dob') || '1999-08-20');
  const [p2Tob, setP2Tob] = useState(() => localStorage.getItem('km_p2_tob') || '14:15');
  const [p2City, setP2City] = useState<CityLocation>(() => {
    try {
      const saved = localStorage.getItem('km_p2_city');
      if (saved) return JSON.parse(saved);
    } catch {}
    return POPULAR_CITIES[5]; // Mumbai
  });
  const [p2CityQuery, setP2CityQuery] = useState(
    p2City.tehsil ? `${p2City.name} (Tehsil: ${p2City.tehsil}, Dist: ${p2City.district})` : p2City.name
  );
  const [p2CityResults, setP2CityResults] = useState<CityLocation[]>([]);
  const [p2ShowCityDropdown, setP2ShowCityDropdown] = useState(false);
  const [p2Searching, setP2Searching] = useState(false);

  const p1LocationRef = useRef<HTMLDivElement>(null);
  const p2LocationRef = useRef<HTMLDivElement>(null);
  const p1DebounceTimer = useRef<number | null>(null);
  const p2DebounceTimer = useRef<number | null>(null);

  // Global click-outside and Escape key listener to close dropdowns
  useEffect(() => {
    function handleClickOutside(e: MouseEvent | TouchEvent) {
      if (p1LocationRef.current && !p1LocationRef.current.contains(e.target as Node)) {
        setP1ShowCityDropdown(false);
      }
      if (p2LocationRef.current && !p2LocationRef.current.contains(e.target as Node)) {
        setP2ShowCityDropdown(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setP1ShowCityDropdown(false);
        setP2ShowCityDropdown(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Debounced search for Person 1 (Only runs when query length >= 2)
  useEffect(() => {
    const trimmed = p1CityQuery.trim();
    if (!trimmed || trimmed.length < 2) {
      setP1CityResults([]);
      setP1ShowCityDropdown(false);
      return;
    }

    // Instant local matches first
    const instant = findMatchingCities(trimmed);
    setP1CityResults(instant);

    if (p1DebounceTimer.current) clearTimeout(p1DebounceTimer.current);

    p1DebounceTimer.current = window.setTimeout(async () => {
      setP1Searching(true);
      try {
        const online = await searchLocationsOnline(trimmed);
        if (online && online.length > 0) {
          setP1CityResults(online);
        }
      } finally {
        setP1Searching(false);
      }
    }, 350);

    return () => {
      if (p1DebounceTimer.current) clearTimeout(p1DebounceTimer.current);
    };
  }, [p1CityQuery]);

  // Debounced search for Person 2 (Only runs when query length >= 2)
  useEffect(() => {
    const trimmed = p2CityQuery.trim();
    if (!trimmed || trimmed.length < 2) {
      setP2CityResults([]);
      setP2ShowCityDropdown(false);
      return;
    }

    const instant = findMatchingCities(trimmed);
    setP2CityResults(instant);

    if (p2DebounceTimer.current) clearTimeout(p2DebounceTimer.current);

    p2DebounceTimer.current = window.setTimeout(async () => {
      setP2Searching(true);
      try {
        const online = await searchLocationsOnline(trimmed);
        if (online && online.length > 0) {
          setP2CityResults(online);
        }
      } finally {
        setP2Searching(false);
      }
    }, 350);

    return () => {
      if (p2DebounceTimer.current) clearTimeout(p2DebounceTimer.current);
    };
  }, [p2CityQuery]);

  function handleCalculate() {
    setError('');

    const name1 = p1Name.trim();
    const name2 = p2Name.trim();

    if (!name1) {
      setError(lang === 'hi' ? 'कृपया अपना नाम दर्ज करें (Person 1).' : 'PLEASE ENTER YOUR NAME (PERSON 1).');
      setActivePerson('p1');
      return;
    }
    if (!p1Dob) {
      setError(lang === 'hi' ? 'कृपया अपनी जन्म तिथि दर्ज करें।' : 'PLEASE ENTER YOUR DATE OF BIRTH.');
      setActivePerson('p1');
      return;
    }
    if (!name2) {
      setError(lang === 'hi' ? "कृपया पार्टनर का नाम दर्ज करें (Person 2)." : "PLEASE ENTER YOUR PARTNER'S NAME (PERSON 2).");
      setActivePerson('p2');
      return;
    }
    if (!p2Dob) {
      setError(lang === 'hi' ? "कृपया पार्टनर की जन्म तिथि दर्ज करें।" : "PLEASE ENTER YOUR PARTNER'S DATE OF BIRTH.");
      setActivePerson('p2');
      return;
    }

    try {
      localStorage.setItem('km_p1_name', name1);
      localStorage.setItem('km_p1_gender', p1Gender);
      localStorage.setItem('km_p1_dob', p1Dob);
      localStorage.setItem('km_p1_tob', p1Tob);
      localStorage.setItem('km_p1_city', JSON.stringify(p1City));

      localStorage.setItem('km_p2_name', name2);
      localStorage.setItem('km_p2_gender', p2Gender);
      localStorage.setItem('km_p2_dob', p2Dob);
      localStorage.setItem('km_p2_tob', p2Tob);
      localStorage.setItem('km_p2_city', JSON.stringify(p2City));
    } catch {}

    setLoading(true);

    try {
      const b1: BirthDetails = {
        name: name1,
        gender: p1Gender,
        dob: p1Dob,
        tob: p1Tob || '12:00',
        location: `${p1City.name}${p1City.district ? `, Dist: ${p1City.district}` : ''}, ${p1City.state || p1City.country}`,
        lat: p1City.lat,
        lng: p1City.lng,
        timezone: p1City.timezone,
      };

      const b2: BirthDetails = {
        name: name2,
        gender: p2Gender,
        dob: p2Dob,
        tob: p2Tob || '12:00',
        location: `${p2City.name}${p2City.district ? `, Dist: ${p2City.district}` : ''}, ${p2City.state || p2City.country}`,
        lat: p2City.lat,
        lng: p2City.lng,
        timezone: p2City.timezone,
      };

      const profile1: AstroProfile = calculateAstroProfile(b1);
      const profile2: AstroProfile = calculateAstroProfile(b2);

      let groom = profile1;
      let bride = profile2;
      if (profile1.gender === 'female' && profile2.gender === 'male') {
        groom = profile2;
        bride = profile1;
      }

      const report = calculateAshtakootMilan(groom, bride);
      setTimeout(() => {
        setLoading(false);
        onMatchCalculated(report);
      }, 350);
    } catch (err) {
      console.error('[KUNDALI CALC ERROR]', err);
      setLoading(false);
      setError(lang === 'hi' ? 'कुंडली मिलान गणना में त्रुटि हुई। कृपया जन्म विवरण की जांच करें।' : 'Could not calculate Kundali Milan. Please verify dates and times.');
    }
  }

  return (
    <div className="kundali-form-container">
      {/* Top Person Switcher Pills */}
      <div className="kundali-person-nav">
        <button
          type="button"
          className={`kundali-person-pill ${activePerson === 'p1' ? 'active' : ''}`}
          onClick={() => setActivePerson('p1')}
          id="km-tab-person1"
        >
          <span className="pill-avatar">{p1Gender === 'female' ? '👩' : p1Gender === 'male' ? '👨' : '⚡'}</span>
          <span className="pill-text">
            <strong>{p1Name.trim() || (lang === 'hi' ? 'आप (Person 1)' : 'Person 1')}</strong>
            <small>{t.person1Subtitle}</small>
          </span>
        </button>

        <div className="kundali-nav-spark">❤️ ⚡</div>

        <button
          type="button"
          className={`kundali-person-pill ${activePerson === 'p2' ? 'active' : ''}`}
          onClick={() => setActivePerson('p2')}
          id="km-tab-person2"
        >
          <span className="pill-avatar">{p2Gender === 'female' ? '👩' : p2Gender === 'male' ? '👨' : '⚡'}</span>
          <span className="pill-text">
            <strong>{p2Name.trim() || (lang === 'hi' ? 'पार्टनर' : 'Partner')}</strong>
            <small>{t.person2Subtitle}</small>
          </span>
        </button>
      </div>

      {/* PERSON 1 FORM SECTION */}
      {activePerson === 'p1' && (
        <div className="kundali-pane fade-in">
          <div className="kundali-section-header">
            <span className="section-badge">PERSON 1</span>
            <h3 className="section-title">{t.person1Title}</h3>
          </div>

          <div className="input-group">
            <div className="input-label-row">
              <label className="input-label" htmlFor="km-p1-name">{t.p1NameLabel}</label>
            </div>
            <input
              id="km-p1-name"
              className="input-field"
              type="text"
              placeholder={lang === 'hi' ? 'उदा. राहुल शर्मा' : 'e.g. Rahul Sharma'}
              maxLength={30}
              value={p1Name}
              onChange={(e) => setP1Name(e.target.value)}
              autoComplete="name"
            />
          </div>

          <div className="gender-selector-group">
            <div className="gender-label">{t.genderLabel}</div>
            <div className="gender-chips">
              <button
                type="button"
                className={`gender-chip ${p1Gender === 'male' ? 'active' : ''}`}
                onClick={() => setP1Gender('male')}
                id="km-p1-male"
              >
                {t.genderMale}
              </button>
              <button
                type="button"
                className={`gender-chip ${p1Gender === 'female' ? 'active' : ''}`}
                onClick={() => setP1Gender('female')}
                id="km-p1-female"
              >
                {t.genderFemale}
              </button>
              <button
                type="button"
                className={`gender-chip ${p1Gender === 'other' ? 'active' : ''}`}
                onClick={() => setP1Gender('other')}
                id="km-p1-other"
              >
                {t.genderOther}
              </button>
            </div>
          </div>

          <div className="kundali-grid-2">
            <div className="input-group">
              <div className="input-label-row">
                <label className="input-label" htmlFor="km-p1-dob">{t.dobLabel}</label>
              </div>
              <input
                id="km-p1-dob"
                className="input-field"
                type="date"
                value={p1Dob}
                max="2030-12-31"
                min="1940-01-01"
                onChange={(e) => setP1Dob(e.target.value)}
              />
            </div>

            <div className="input-group">
              <div className="input-label-row">
                <label className="input-label" htmlFor="km-p1-tob">{t.tobLabel}</label>
                <span className="input-hint">{t.tobHint}</span>
              </div>
              <input
                id="km-p1-tob"
                className="input-field"
                type="time"
                value={p1Tob}
                onChange={(e) => setP1Tob(e.target.value)}
              />
            </div>
          </div>

          {/* Location with District & Tehsil Autocomplete + Click-Outside Auto-Dismiss */}
          <div className="input-group" style={{ position: 'relative' }} ref={p1LocationRef}>
            <div className="input-label-row">
              <label className="input-label" htmlFor="km-p1-city">
                {lang === 'hi' ? '📍 जन्म स्थान (तहसील / ज़िला / शहर)' : '📍 Birth Location (Tehsil / District / City)'}
              </label>
              <span className="input-hint">
                {p1Searching ? '⚡ Searching GPS...' : (lang === 'hi' ? 'टाइप करने पर सुझाव आएंगे' : 'Type 2+ letters')}
              </span>
            </div>

            <div className="input-field-wrap-relative">
              <input
                id="km-p1-city"
                className="input-field"
                type="text"
                placeholder={lang === 'hi' ? 'तहसील या ज़िला खोजें जैसे मुज़फ़्फ़रनगर, रोहतक, ब्यावर, मेरठ...' : 'Type Tehsil, District e.g. Muzaffarnagar, Rohtak, Beawar...'}
                value={p1CityQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setP1CityQuery(val);
                  if (val.trim().length >= 2) {
                    setP1ShowCityDropdown(true);
                  } else {
                    setP1ShowCityDropdown(false);
                  }
                }}
                autoComplete="off"
              />

              {p1CityQuery && (
                <button
                  type="button"
                  className="input-clear-btn"
                  onClick={() => {
                    setP1CityQuery('');
                    setP1ShowCityDropdown(false);
                  }}
                  title="Clear location"
                  aria-label="Clear location input"
                >
                  ✕
                </button>
              )}
            </div>

            {p1ShowCityDropdown && p1CityResults.length > 0 && (
              <div className="kundali-city-dropdown">
                {p1CityResults.map((c, i) => (
                  <div
                    key={i}
                    className="city-item"
                    onClick={() => {
                      setP1City(c);
                      setP1CityQuery(
                        c.tehsil
                          ? `${c.name} (Tehsil: ${c.tehsil}, Dist: ${c.district || c.name})`
                          : `${c.name}${c.district ? `, Dist: ${c.district}` : ''}`
                      );
                      setP1ShowCityDropdown(false);
                    }}
                  >
                    <div className="city-item-top">
                      <span className="city-name-bold">📍 {c.name}</span>
                      {c.tehsil && <span className="city-tehsil-badge">तहसील: {c.tehsil}</span>}
                      {c.district && <span className="city-district-badge">ज़िला: {c.district}</span>}
                    </div>
                    <div className="city-item-meta">
                      <span>{c.state ? `${c.state}, ` : ''}{c.country}</span>
                      <span className="city-coords-tag">🎯 {c.lat.toFixed(3)}°N, {c.lng.toFixed(3)}°E</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* GPS & Astronomical Precision Verified Card */}
            <div className="location-accuracy-badge">
              <span className="acc-dot" />
              <div className="acc-details">
                <span className="acc-title">
                  <strong>{p1City.name}</strong>
                  {p1City.tehsil && <span> • <em>Tehsil:</em> {p1City.tehsil}</span>}
                  {p1City.district && <span> • <em>District:</em> {p1City.district}</span>}
                  {p1City.state && <span> ({p1City.state})</span>}
                </span>
                <span className="acc-coords">
                  🎯 GPS Precision: {p1City.lat.toFixed(4)}° N, {p1City.lng.toFixed(4)}° E • Timezone: UTC {p1City.timezone >= 0 ? `+${p1City.timezone}` : p1City.timezone}h
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn btn--outline"
            onClick={() => {
              if (!p1Name.trim()) {
                setError(lang === 'hi' ? 'कृपया पहले अपना नाम भरें' : 'Please enter your name first');
                return;
              }
              setError('');
              setActivePerson('p2');
            }}
            style={{ marginTop: 8 }}
            id="km-next-to-partner"
          >
            {t.continueToPartner} ({p2Name.trim() || (lang === 'hi' ? 'पार्टनर' : 'Person 2')})
          </button>
        </div>
      )}

      {/* PERSON 2 FORM SECTION */}
      {activePerson === 'p2' && (
        <div className="kundali-pane fade-in">
          <div className="kundali-section-header">
            <span className="section-badge section-badge--pink">PERSON 2</span>
            <h3 className="section-title">{t.person2Title}</h3>
          </div>

          <div className="input-group">
            <div className="input-label-row">
              <label className="input-label" htmlFor="km-p2-name">{t.p2NameLabel}</label>
            </div>
            <input
              id="km-p2-name"
              className="input-field"
              type="text"
              placeholder={lang === 'hi' ? 'उदा. प्रिया शर्मा' : 'e.g. Priya Sharma'}
              maxLength={30}
              value={p2Name}
              onChange={(e) => setP2Name(e.target.value)}
              autoComplete="name"
            />
          </div>

          <div className="gender-selector-group">
            <div className="gender-label">{t.genderLabel}</div>
            <div className="gender-chips">
              <button
                type="button"
                className={`gender-chip ${p2Gender === 'male' ? 'active' : ''}`}
                onClick={() => setP2Gender('male')}
                id="km-p2-male"
              >
                {t.genderMale}
              </button>
              <button
                type="button"
                className={`gender-chip ${p2Gender === 'female' ? 'active' : ''}`}
                onClick={() => setP2Gender('female')}
                id="km-p2-female"
              >
                {t.genderFemale}
              </button>
              <button
                type="button"
                className={`gender-chip ${p2Gender === 'other' ? 'active' : ''}`}
                onClick={() => setP2Gender('other')}
                id="km-p2-other"
              >
                {t.genderOther}
              </button>
            </div>
          </div>

          <div className="kundali-grid-2">
            <div className="input-group">
              <div className="input-label-row">
                <label className="input-label" htmlFor="km-p2-dob">{t.dobLabel}</label>
              </div>
              <input
                id="km-p2-dob"
                className="input-field"
                type="date"
                value={p2Dob}
                max="2030-12-31"
                min="1940-01-01"
                onChange={(e) => setP2Dob(e.target.value)}
              />
            </div>

            <div className="input-group">
              <div className="input-label-row">
                <label className="input-label" htmlFor="km-p2-tob">{t.tobLabel}</label>
                <span className="input-hint">{t.tobHint}</span>
              </div>
              <input
                id="km-p2-tob"
                className="input-field"
                type="time"
                value={p2Tob}
                onChange={(e) => setP2Tob(e.target.value)}
              />
            </div>
          </div>

          {/* Location with District & Tehsil Autocomplete + Click-Outside Auto-Dismiss */}
          <div className="input-group" style={{ position: 'relative' }} ref={p2LocationRef}>
            <div className="input-label-row">
              <label className="input-label" htmlFor="km-p2-city">
                {lang === 'hi' ? '📍 जन्म स्थान (तहसील / ज़िला / शहर)' : '📍 Birth Location (Tehsil / District / City)'}
              </label>
              <span className="input-hint">
                {p2Searching ? '⚡ Searching GPS...' : (lang === 'hi' ? 'टाइप करने पर सुझाव आएंगे' : 'Type 2+ letters')}
              </span>
            </div>

            <div className="input-field-wrap-relative">
              <input
                id="km-p2-city"
                className="input-field"
                type="text"
                placeholder={lang === 'hi' ? 'तहसील या ज़िला खोजें जैसे मुज़फ़्फ़रनगर, रोहतक, ब्यावर, मेरठ...' : 'Type Tehsil, District e.g. Muzaffarnagar, Rohtak, Beawar...'}
                value={p2CityQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setP2CityQuery(val);
                  if (val.trim().length >= 2) {
                    setP2ShowCityDropdown(true);
                  } else {
                    setP2ShowCityDropdown(false);
                  }
                }}
                autoComplete="off"
              />

              {p2CityQuery && (
                <button
                  type="button"
                  className="input-clear-btn"
                  onClick={() => {
                    setP2CityQuery('');
                    setP2ShowCityDropdown(false);
                  }}
                  title="Clear location"
                  aria-label="Clear location input"
                >
                  ✕
                </button>
              )}
            </div>

            {p2ShowCityDropdown && p2CityResults.length > 0 && (
              <div className="kundali-city-dropdown">
                {p2CityResults.map((c, i) => (
                  <div
                    key={i}
                    className="city-item"
                    onClick={() => {
                      setP2City(c);
                      setP2CityQuery(
                        c.tehsil
                          ? `${c.name} (Tehsil: ${c.tehsil}, Dist: ${c.district || c.name})`
                          : `${c.name}${c.district ? `, Dist: ${c.district}` : ''}`
                      );
                      setP2ShowCityDropdown(false);
                    }}
                  >
                    <div className="city-item-top">
                      <span className="city-name-bold">📍 {c.name}</span>
                      {c.tehsil && <span className="city-tehsil-badge">तहसील: {c.tehsil}</span>}
                      {c.district && <span className="city-district-badge">ज़िला: {c.district}</span>}
                    </div>
                    <div className="city-item-meta">
                      <span>{c.state ? `${c.state}, ` : ''}{c.country}</span>
                      <span className="city-coords-tag">🎯 {c.lat.toFixed(3)}°N, {c.lng.toFixed(3)}°E</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* GPS & Astronomical Precision Verified Card */}
            <div className="location-accuracy-badge">
              <span className="acc-dot" />
              <div className="acc-details">
                <span className="acc-title">
                  <strong>{p2City.name}</strong>
                  {p2City.tehsil && <span> • <em>Tehsil:</em> {p2City.tehsil}</span>}
                  {p2City.district && <span> • <em>District:</em> {p2City.district}</span>}
                  {p2City.state && <span> ({p2City.state})</span>}
                </span>
                <span className="acc-coords">
                  🎯 GPS Precision: {p2City.lat.toFixed(4)}° N, {p2City.lng.toFixed(4)}° E • Timezone: UTC {p2City.timezone >= 0 ? `+${p2City.timezone}` : p2City.timezone}h
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn btn--outline"
            onClick={() => setActivePerson('p1')}
            style={{ marginTop: 8 }}
            id="km-back-to-p1"
          >
            {t.backToPerson1} ({p1Name.trim() || (lang === 'hi' ? 'आप' : 'You')})
          </button>
        </div>
      )}

      {error && <ErrorMessage message={error} />}

      <button
        className="btn btn--pink btn--large kundali-calc-btn"
        onClick={handleCalculate}
        disabled={loading}
        id="calculate-kundali-btn"
        style={{ marginTop: 16 }}
      >
        {loading ? (
          <span className="spinner" style={{ width: 22, height: 22, borderWidth: 2 }} />
        ) : (
          t.calcMatchBtn
        )}
      </button>

      <div className="kundali-footer-badge">
        <span>🪐 Exact District & Tehsil GPS Coordinates • 100% Astronomical Sidereal Lahiri Ayanamsa</span>
      </div>
    </div>
  );
}
