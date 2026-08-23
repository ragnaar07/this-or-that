import * as Astronomy from 'astronomy-engine';

export interface BirthDetails {
  name: string;
  gender: 'male' | 'female' | 'other';
  dob: string; // YYYY-MM-DD
  tob: string; // HH:MM
  location: string;
  lat?: number;
  lng?: number;
  timezone?: number;
}

export interface AstroProfile {
  name: string;
  gender: 'male' | 'female' | 'other';
  dob: string;
  tob: string;
  location: string;
  sunSign: string;
  moonSign: string;
  rashiHindi: string;
  rashiNumber: number;
  rashiLord: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  elementHindi: string;
  nakshatra: string;
  nakshatraHindi: string;
  nakshatraNumber: number;
  nakshatraPada: number;
  nakshatraLord: string;
  gana: 'Deva' | 'Manushya' | 'Rakshasa';
  varna: 'Brahmin' | 'Kshatriya' | 'Vaishya' | 'Shudra';
  vashya: 'Chatushpad' | 'Manav' | 'Jalchar' | 'Vanachar' | 'Keeta';
  yoni: string;
  yoniAnimal: string;
  nadi: 'Adi' | 'Madhya' | 'Antya';
  nadiHindi: string;
  moonLongitude: number;
  sunLongitude: number;
  isManglik: boolean;
  manglikStatus: string;
  natureTraits: string[];
  swabhavSummary: string;
  emotionalStyle: string;
  communicationStyle: string;
  strengths: string[];
  vulnerabilities: string[];
}

export interface KootaResult {
  id: string;
  name: string;
  nameHindi: string;
  maxPoints: number;
  obtainedPoints: number;
  description: string;
  status: 'EXCELLENT' | 'GOOD' | 'AVERAGE' | 'NEEDS_CARE';
  groomValue: string;
  brideValue: string;
  insight: string;
}

export interface KundaliMilanReport {
  person1: AstroProfile;
  person2: AstroProfile;
  totalGunas: number;
  maxGunas: 36;
  matchPercentage: number;
  verdictCategory: 'UTKRISHT' | 'SHUBH' | 'MADHYAM' | 'CHALLENGING';
  verdictTitle: string;
  verdictSubtitle: string;
  kootas: KootaResult[];
  swabhavComparison: {
    person1Swabhav: string;
    person2Swabhav: string;
    dynamicAnalysis: string;
    conflictResolutionStyle: string;
    intimacyAndEmotionalBond: string;
  };
  similarities: string[];
  differences: string[];
  planetarySynergy: {
    moonFriendship: string;
    elementHarmony: string;
    marsSynergy: string;
    spiritualWavelength: string;
  };
  doshaAnalysis: {
    manglikCheck: string;
    nadiDosha: string;
    bhakootDosha: string;
    remediesAndAdvice: string[];
  };
  relationshipAdvice: string[];
  generatedAt: string;
}

const RASHIS = [
  { en: 'Aries', hi: 'मेष (Mesh)', lord: 'Mars', element: 'Fire', elHi: 'अग्नि (Agni)', varna: 'Kshatriya', vashya: 'Chatushpad' },
  { en: 'Taurus', hi: 'वृषभ (Vrishabh)', lord: 'Venus', element: 'Earth', elHi: 'पृथ्वी (Prithvi)', varna: 'Vaishya', vashya: 'Chatushpad' },
  { en: 'Gemini', hi: 'मिथुन (Mithun)', lord: 'Mercury', element: 'Air', elHi: 'वायु (Vayu)', varna: 'Shudra', vashya: 'Manav' },
  { en: 'Cancer', hi: 'कर्क (Kark)', lord: 'Moon', element: 'Water', elHi: 'जल (Jal)', varna: 'Brahmin', vashya: 'Jalchar' },
  { en: 'Leo', hi: 'सिंह (Singh)', lord: 'Sun', element: 'Fire', elHi: 'अग्नि (Agni)', varna: 'Kshatriya', vashya: 'Vanachar' },
  { en: 'Virgo', hi: 'कन्या (Kanya)', lord: 'Mercury', element: 'Earth', elHi: 'पृथ्वी (Prithvi)', varna: 'Vaishya', vashya: 'Manav' },
  { en: 'Libra', hi: 'तुला (Tula)', lord: 'Venus', element: 'Air', elHi: 'वायु (Vayu)', varna: 'Shudra', vashya: 'Manav' },
  { en: 'Scorpio', hi: 'वृश्चिक (Vrishchik)', lord: 'Mars', element: 'Water', elHi: 'जल (Jal)', varna: 'Brahmin', vashya: 'Keeta' },
  { en: 'Sagittarius', hi: 'धनु (Dhanu)', lord: 'Jupiter', element: 'Fire', elHi: 'अग्नि (Agni)', varna: 'Kshatriya', vashya: 'Manav' },
  { en: 'Capricorn', hi: 'मकर (Makar)', lord: 'Saturn', element: 'Earth', elHi: 'पृथ्वी (Prithvi)', varna: 'Vaishya', vashya: 'Jalchar' },
  { en: 'Aquarius', hi: 'कुंभ (Kumbh)', lord: 'Saturn', element: 'Air', elHi: 'वायु (Vayu)', varna: 'Shudra', vashya: 'Manav' },
  { en: 'Pisces', hi: 'मीन (Meen)', lord: 'Jupiter', element: 'Water', elHi: 'जल (Jal)', varna: 'Brahmin', vashya: 'Jalchar' },
] as const;

const NAKSHATRAS = [
  { en: 'Ashwini', hi: 'अश्विनी', lord: 'Ketu', gana: 'Deva', yoni: 'Horse', nadi: 'Adi' },
  { en: 'Bharani', hi: 'भरणी', lord: 'Venus', gana: 'Manushya', yoni: 'Elephant', nadi: 'Madhya' },
  { en: 'Krittika', hi: 'कृत्तिका', lord: 'Sun', gana: 'Rakshasa', yoni: 'Sheep', nadi: 'Antya' },
  { en: 'Rohini', hi: 'रोहिणी', lord: 'Moon', gana: 'Manushya', yoni: 'Serpent', nadi: 'Antya' },
  { en: 'Mrigashirsha', hi: 'मृगशिरा', lord: 'Mars', gana: 'Deva', yoni: 'Serpent', nadi: 'Madhya' },
  { en: 'Ardra', hi: 'आर्द्रा', lord: 'Rahu', gana: 'Manushya', yoni: 'Dog', nadi: 'Adi' },
  { en: 'Punarvasu', hi: 'पुनर्वसु', lord: 'Jupiter', gana: 'Deva', yoni: 'Cat', nadi: 'Adi' },
  { en: 'Pushya', hi: 'पुष्य', lord: 'Saturn', gana: 'Deva', yoni: 'Sheep', nadi: 'Madhya' },
  { en: 'Ashlesha', hi: 'आश्लेषा', lord: 'Mercury', gana: 'Rakshasa', yoni: 'Cat', nadi: 'Antya' },
  { en: 'Magha', hi: 'मघा', lord: 'Ketu', gana: 'Rakshasa', yoni: 'Rat', nadi: 'Antya' },
  { en: 'Purva Phalguni', hi: 'पूर्वाफाल्गुनी', lord: 'Venus', gana: 'Manushya', yoni: 'Rat', nadi: 'Madhya' },
  { en: 'Uttara Phalguni', hi: 'उत्तराफाल्गुनी', lord: 'Sun', gana: 'Manushya', yoni: 'Cow', nadi: 'Adi' },
  { en: 'Hasta', hi: 'हस्त', lord: 'Moon', gana: 'Deva', yoni: 'Buffalo', nadi: 'Adi' },
  { en: 'Chitra', hi: 'चित्रा', lord: 'Mars', gana: 'Rakshasa', yoni: 'Tiger', nadi: 'Madhya' },
  { en: 'Swati', hi: 'स्वाती', lord: 'Rahu', gana: 'Deva', yoni: 'Buffalo', nadi: 'Antya' },
  { en: 'Vishakha', hi: 'विशाखा', lord: 'Jupiter', gana: 'Rakshasa', yoni: 'Tiger', nadi: 'Antya' },
  { en: 'Anuradha', hi: 'अनुराधा', lord: 'Saturn', gana: 'Deva', yoni: 'Deer', nadi: 'Madhya' },
  { en: 'Jyeshtha', hi: 'ज्येष्ठा', lord: 'Mercury', gana: 'Rakshasa', yoni: 'Deer', nadi: 'Adi' },
  { en: 'Mula', hi: 'मूल', lord: 'Ketu', gana: 'Rakshasa', yoni: 'Dog', nadi: 'Adi' },
  { en: 'Purva Ashadha', hi: 'पूर्वाषाढ़ा', lord: 'Venus', gana: 'Manushya', yoni: 'Monkey', nadi: 'Madhya' },
  { en: 'Uttara Ashadha', hi: 'उत्तराषाढ़ा', lord: 'Sun', gana: 'Manushya', yoni: 'Mongoose', nadi: 'Antya' },
  { en: 'Shravana', hi: 'श्रवण', lord: 'Moon', gana: 'Deva', yoni: 'Monkey', nadi: 'Antya' },
  { en: 'Dhanishta', hi: 'धनिष्ठा', lord: 'Mars', gana: 'Rakshasa', yoni: 'Lion', nadi: 'Madhya' },
  { en: 'Shatabhisha', hi: 'शतभिषा', lord: 'Rahu', gana: 'Rakshasa', yoni: 'Horse', nadi: 'Adi' },
  { en: 'Purva Bhadrapada', hi: 'पूर्वाभाद्रपद', lord: 'Jupiter', gana: 'Manushya', yoni: 'Lion', nadi: 'Adi' },
  { en: 'Uttara Bhadrapada', hi: 'उत्तराभाद्रपद', lord: 'Saturn', gana: 'Manushya', yoni: 'Cow', nadi: 'Madhya' },
  { en: 'Revati', hi: 'रेवती', lord: 'Mercury', gana: 'Deva', yoni: 'Elephant', nadi: 'Antya' },
] as const;

const PLANETARY_FRIENDSHIP: Record<string, Record<string, number>> = {
  Sun: { Sun: 1, Moon: 1, Mars: 1, Mercury: 0, Jupiter: 1, Venus: -1, Saturn: -1 },
  Moon: { Sun: 1, Moon: 1, Mars: 0, Mercury: 1, Jupiter: 0, Venus: 0, Saturn: 0 },
  Mars: { Sun: 1, Moon: 1, Mars: 1, Mercury: -1, Jupiter: 1, Venus: 0, Saturn: 0 },
  Mercury: { Sun: 1, Moon: -1, Mars: 0, Mercury: 1, Jupiter: 0, Venus: 1, Saturn: 0 },
  Jupiter: { Sun: 1, Moon: 1, Mars: 1, Mercury: -1, Jupiter: 1, Venus: -1, Saturn: 0 },
  Venus: { Sun: -1, Moon: -1, Mars: 0, Mercury: 1, Jupiter: 0, Venus: 1, Saturn: 1 },
  Saturn: { Sun: -1, Moon: -1, Mars: -1, Mercury: 1, Jupiter: 0, Venus: 1, Saturn: 1 },
};

const YONI_ENEMIES: [string, string][] = [
  ['Horse', 'Buffalo'],
  ['Elephant', 'Lion'],
  ['Sheep', 'Monkey'],
  ['Serpent', 'Mongoose'],
  ['Dog', 'Deer'],
  ['Cat', 'Rat'],
  ['Cow', 'Tiger'],
];

export function getLahiriAyanamsa(date: Date): number {
  const jd = Astronomy.MakeTime(date).ut;
  const t = (jd - 2451545.0) / 36525.0;
  return 23.85611 + 1.396042 * t + 0.000308 * t * t;
}

export function getSiderealLongitude(bodyName: 'Moon' | 'Sun' | 'Mars' | 'Jupiter' | 'Venus' | 'Mercury' | 'Saturn', date: Date): number {
  try {
    const bodyMap: Record<string, Astronomy.Body> = {
      Moon: Astronomy.Body.Moon,
      Sun: Astronomy.Body.Sun,
      Mars: Astronomy.Body.Mars,
      Jupiter: Astronomy.Body.Jupiter,
      Venus: Astronomy.Body.Venus,
      Mercury: Astronomy.Body.Mercury,
      Saturn: Astronomy.Body.Saturn,
    };
    const body = bodyMap[bodyName] ?? Astronomy.Body.Moon;
    const time = Astronomy.MakeTime(date);
    const vec = Astronomy.GeoVector(body, time, false);
    const ecliptic = Astronomy.Ecliptic(vec);
    const tropicalLon = ecliptic.elon;
    const ayanamsa = getLahiriAyanamsa(date);
    let siderealLon = (tropicalLon - ayanamsa) % 360;
    if (siderealLon < 0) siderealLon += 360;
    return siderealLon;
  } catch {
    const year = date.getUTCFullYear();
    const dayOfYear = Math.floor((date.getTime() - new Date(year, 0, 0).getTime()) / 86400000);
    return ((dayOfYear * 13.176) % 360);
  }
}

export function parseBirthDateTime(dob: string, tob: string, timezone = 5.5): Date {
  const [year, month, day] = dob.split('-').map(Number);
  const [hours, minutes] = tob ? tob.split(':').map(Number) : [12, 0];
  const localMinutes = hours * 60 + minutes;
  const utcMinutes = localMinutes - Math.round(timezone * 60);
  const utcDate = new Date(Date.UTC(year, (month || 1) - 1, day || 1, 0, 0, 0));
  utcDate.setUTCMinutes(utcMinutes);
  return utcDate;
}

export function calculateBackendAstroProfile(details: BirthDetails): AstroProfile {
  const birthDate = parseBirthDateTime(details.dob, details.tob, details.timezone ?? 5.5);
  const moonLon = getSiderealLongitude('Moon', birthDate);
  const sunLon = getSiderealLongitude('Sun', birthDate);
  const marsLon = getSiderealLongitude('Mars', birthDate);

  const rashiIndex = Math.floor(moonLon / 30) % 12;
  const rashiData = RASHIS[rashiIndex];

  const sunRashiIndex = Math.floor(sunLon / 30) % 12;
  const sunSignData = RASHIS[sunRashiIndex];

  const nakshatraDegrees = 360 / 27;
  const nakshatraIndex = Math.floor(moonLon / nakshatraDegrees) % 27;
  const nakshatraData = NAKSHATRAS[nakshatraIndex];

  const degreeInNakshatra = moonLon % nakshatraDegrees;
  const pada = Math.floor(degreeInNakshatra / (nakshatraDegrees / 4)) + 1;

  const marsRashiIndex = Math.floor(marsLon / 30) % 12;
  const houseFromMoon = ((marsRashiIndex - rashiIndex + 12) % 12) + 1;
  const isManglik = [1, 2, 4, 7, 8, 12].includes(houseFromMoon);

  return {
    name: details.name.trim() || 'Partner',
    gender: details.gender,
    dob: details.dob,
    tob: details.tob,
    location: details.location || 'India',
    sunSign: sunSignData.en,
    moonSign: rashiData.en,
    rashiHindi: rashiData.hi,
    rashiNumber: rashiIndex,
    rashiLord: rashiData.lord,
    element: rashiData.element as 'Fire' | 'Earth' | 'Air' | 'Water',
    elementHindi: rashiData.elHi,
    nakshatra: nakshatraData.en,
    nakshatraHindi: nakshatraData.hi,
    nakshatraNumber: nakshatraIndex,
    nakshatraPada: pada,
    nakshatraLord: nakshatraData.lord,
    gana: nakshatraData.gana as 'Deva' | 'Manushya' | 'Rakshasa',
    varna: rashiData.varna as 'Brahmin' | 'Kshatriya' | 'Vaishya' | 'Shudra',
    vashya: rashiData.vashya as 'Chatushpad' | 'Manav' | 'Jalchar' | 'Vanachar' | 'Keeta',
    yoni: nakshatraData.yoni,
    yoniAnimal: nakshatraData.yoni,
    nadi: nakshatraData.nadi as 'Adi' | 'Madhya' | 'Antya',
    nadiHindi: nakshatraData.nadi === 'Adi' ? 'आदि (Vata)' : nakshatraData.nadi === 'Madhya' ? 'मध्य (Pitta)' : 'अंत्य (Kapha)',
    moonLongitude: parseFloat(moonLon.toFixed(2)),
    sunLongitude: parseFloat(sunLon.toFixed(2)),
    isManglik,
    manglikStatus: isManglik ? 'Manglik' : 'Non-Manglik',
    natureTraits: ['Honest', 'Passionate', 'Dedicated'],
    swabhavSummary: `Natural balance of ${rashiData.en} with ${nakshatraData.en} lunar influence.`,
    emotionalStyle: 'Deep and expressive',
    communicationStyle: 'Clear and respectful',
    strengths: [`Rashi Lord ${rashiData.lord}`],
    vulnerabilities: ['Impatience in uncertainty'],
  };
}
