import * as Astronomy from 'astronomy-engine';

export interface BirthDetails {
  name: string;
  gender: 'male' | 'female' | 'other';
  dob: string; // YYYY-MM-DD
  tob: string; // HH:MM
  location: string;
  lat?: number;
  lng?: number;
  timezone?: number; // offset in hours, default +5.5 for IST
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
  rashiNumber: number; // 0 to 11
  rashiLord: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  elementHindi: string;
  nakshatra: string;
  nakshatraHindi: string;
  nakshatraNumber: number; // 0 to 26
  nakshatraPada: number; // 1 to 4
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
  totalGunas: number; // out of 36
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

// -------------------------------------------------------------
// VEDIC CONSTANTS & TABLES
// -------------------------------------------------------------

export const RASHIS = [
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

export const NAKSHATRAS = [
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

// Planetary Friendship matrix: 1: Friend, 0: Neutral, -1: Enemy
const PLANETARY_FRIENDSHIP: Record<string, Record<string, number>> = {
  Sun: { Sun: 1, Moon: 1, Mars: 1, Mercury: 0, Jupiter: 1, Venus: -1, Saturn: -1 },
  Moon: { Sun: 1, Moon: 1, Mars: 0, Mercury: 1, Jupiter: 0, Venus: 0, Saturn: 0 },
  Mars: { Sun: 1, Moon: 1, Mars: 1, Mercury: -1, Jupiter: 1, Venus: 0, Saturn: 0 },
  Mercury: { Sun: 1, Moon: -1, Mars: 0, Mercury: 1, Jupiter: 0, Venus: 1, Saturn: 0 },
  Jupiter: { Sun: 1, Moon: 1, Mars: 1, Mercury: -1, Jupiter: 1, Venus: -1, Saturn: 0 },
  Venus: { Sun: -1, Moon: -1, Mars: 0, Mercury: 1, Jupiter: 0, Venus: 1, Saturn: 1 },
  Saturn: { Sun: -1, Moon: -1, Mars: -1, Mercury: 1, Jupiter: 0, Venus: 1, Saturn: 1 },
};

// Sworn enemies in Yoni table (0 points)
const YONI_ENEMIES: [string, string][] = [
  ['Horse', 'Buffalo'],
  ['Elephant', 'Lion'],
  ['Sheep', 'Monkey'],
  ['Serpent', 'Mongoose'],
  ['Dog', 'Deer'],
  ['Cat', 'Rat'],
  ['Cow', 'Tiger'],
];

// -------------------------------------------------------------
// HIGH PRECISION ASTRONOMY CALCULATIONS
// -------------------------------------------------------------

/**
 * Computes Lahiri (Chitrapaksha) Ayanamsa for a given UTC Date
 */
export function getLahiriAyanamsa(date: Date): number {
  const jd = Astronomy.MakeTime(date).ut;
  const t = (jd - 2451545.0) / 36525.0; // centuries since J2000.0
  // Standard accurate Lahiri formula
  const ayanamsa = 23.85611 + 1.396042 * t + 0.000308 * t * t;
  return ayanamsa;
}

/**
 * Calculates Sidereal Longitude using Astronomy Engine & Lahiri Ayanamsa
 */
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
    // Fallback approximation if engine vector computation encounters edge case
    const year = date.getUTCFullYear();
    const dayOfYear = Math.floor((date.getTime() - new Date(year, 0, 0).getTime()) / 86400000);
    return ((dayOfYear * 13.176) % 360);
  }
}

/**
 * Parse birth details into standard Date object
 */
export function parseBirthDateTime(dob: string, tob: string, timezone = 5.5): Date {
  const [year, month, day] = dob.split('-').map(Number);
  const [hours, minutes] = tob ? tob.split(':').map(Number) : [12, 0];
  
  // Calculate UTC timestamp from local time and timezone offset
  const localMinutes = hours * 60 + minutes;
  const utcMinutes = localMinutes - Math.round(timezone * 60);
  
  const utcDate = new Date(Date.UTC(year, (month || 1) - 1, day || 1, 0, 0, 0));
  utcDate.setUTCMinutes(utcMinutes);
  return utcDate;
}

// -------------------------------------------------------------
// ASTRO PROFILE GENERATOR
// -------------------------------------------------------------

export function calculateAstroProfile(details: BirthDetails): AstroProfile {
  const birthDate = parseBirthDateTime(details.dob, details.tob, details.timezone ?? 5.5);
  
  // Sidereal Longitudes
  const moonLon = getSiderealLongitude('Moon', birthDate);
  const sunLon = getSiderealLongitude('Sun', birthDate);
  const marsLon = getSiderealLongitude('Mars', birthDate);
  
  // Rashi (0 - 11) - 30 deg per rashi
  const rashiIndex = Math.floor(moonLon / 30) % 12;
  const rashiData = RASHIS[rashiIndex];
  
  // Sun Sign (Vedic)
  const sunRashiIndex = Math.floor(sunLon / 30) % 12;
  const sunSignData = RASHIS[sunRashiIndex];
  
  // Nakshatra (0 - 26) - 13 deg 20 min (13.33333 deg)
  const nakshatraDegrees = 360 / 27; // 13.333333333333334
  const nakshatraIndex = Math.floor(moonLon / nakshatraDegrees) % 27;
  const nakshatraData = NAKSHATRAS[nakshatraIndex];
  
  // Pada (1 to 4) - 3 deg 20 min per pada
  const degreeInNakshatra = moonLon % nakshatraDegrees;
  const pada = Math.floor(degreeInNakshatra / (nakshatraDegrees / 4)) + 1;
  
  // Manglik Check: Mars in 1st, 2nd, 4th, 7th, 8th, 12th house relative to Moon
  const marsRashiIndex = Math.floor(marsLon / 30) % 12;
  const houseFromMoon = ((marsRashiIndex - rashiIndex + 12) % 12) + 1;
  const isManglik = [1, 2, 4, 7, 8, 12].includes(houseFromMoon);
  
  const manglikStatus = isManglik
    ? 'Manglik (Mars presence in Key Passion / Energy Zone - high dedication & passion)'
    : 'Non-Manglik (Gentle & steady planetary balance)';

  // Nature, Swabhav & Psychological traits
  const { traits, summary, emotionalStyle, commStyle, strengths, vulns } = getSwabhavInsights(
    rashiData.en,
    nakshatraData.en,
    rashiData.element as 'Fire' | 'Earth' | 'Air' | 'Water',
    nakshatraData.gana as 'Deva' | 'Manushya' | 'Rakshasa'
  );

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
    manglikStatus,
    natureTraits: traits,
    swabhavSummary: summary,
    emotionalStyle,
    communicationStyle: commStyle,
    strengths,
    vulnerabilities: vulns,
  };
}

// -------------------------------------------------------------
// ASHTAKOOT 36-GUN MILAN ENGINE
// -------------------------------------------------------------

export function calculateAshtakootMilan(groom: AstroProfile, bride: AstroProfile): KundaliMilanReport {
  const kootas: KootaResult[] = [];

  // 1. VARNA KOOTA (Max 1 Pt) - Spiritual Ego & Work Compatibility
  const varnaHierarchy: Record<string, number> = {
    Brahmin: 4,
    Kshatriya: 3,
    Vaishya: 2,
    Shudra: 1,
  };
  const gVarna = varnaHierarchy[groom.varna] || 1;
  const bVarna = varnaHierarchy[bride.varna] || 1;
  let varnaPts = gVarna >= bVarna ? 1 : (groom.varna === bride.varna ? 1 : 0);
  kootas.push({
    id: 'varna',
    name: 'Varna Koota (वर्ण)',
    nameHindi: 'वर्ण कूट (मानसिक अहंकार एवं कार्य प्रवृत्ति)',
    maxPoints: 1,
    obtainedPoints: varnaPts,
    groomValue: groom.varna,
    brideValue: bride.varna,
    description: 'Mental ego, work ethic, and ego-harmony in daily life.',
    status: varnaPts === 1 ? 'EXCELLENT' : 'NEEDS_CARE',
    insight: varnaPts === 1
      ? 'Dono ke vichar aur kartavya ki bhavna mein sahaj santulan hai. Mutual respect high rahegi.'
      : 'Ego clash se bachne ke liye khulkar communication aur ek doosre ke kaam ki sarahana zaroori hai.',
  });

  // 2. VASHYA KOOTA (Max 2 Pts) - Mutual Attraction & Dominance
  let vashyaPts = 0;
  if (groom.vashya === bride.vashya) {
    vashyaPts = 2;
  } else if (
    (groom.vashya === 'Manav' && ['Chatushpad', 'Jalchar'].includes(bride.vashya)) ||
    (bride.vashya === 'Manav' && ['Chatushpad', 'Jalchar'].includes(groom.vashya))
  ) {
    vashyaPts = 1;
  } else if (
    (groom.vashya === 'Vanachar' && bride.vashya === 'Manav') ||
    (bride.vashya === 'Vanachar' && groom.vashya === 'Manav')
  ) {
    vashyaPts = 0.5;
  } else {
    vashyaPts = 1;
  }
  kootas.push({
    id: 'vashya',
    name: 'Vashya Koota (वश्य)',
    nameHindi: 'वश्य कूट (परस्पर आकर्षण एवं प्रभाव)',
    maxPoints: 2,
    obtainedPoints: vashyaPts,
    groomValue: groom.vashya,
    brideValue: bride.vashya,
    description: 'Mutual magnetism, attraction, and healthy relationship influence.',
    status: vashyaPts >= 1.5 ? 'EXCELLENT' : vashyaPts >= 1 ? 'GOOD' : 'AVERAGE',
    insight: vashyaPts >= 1.5
      ? 'Aakarshan aur prem ka anokha aakarshan bana rahega. Dono ek doosre ki baat ko aasaani se samjhenge.'
      : 'Ek doosre par dominance banane ke bajaye barabari aur partnership par focus karein.',
  });

  // 3. TARA KOOTA (Max 3 Pts) - Destiny, Health & Star Alignment
  const nGroom = groom.nakshatraNumber;
  const nBride = bride.nakshatraNumber;
  const taraFromGroom = (((nBride - nGroom + 27) % 27) % 9) + 1;
  const taraFromBride = (((nGroom - nBride + 27) % 27) % 9) + 1;
  
  // Auspicious Taras: 2 (Sampat), 4 (Kshema), 6 (Sadhana), 8 (Mitra), 9 (Param Mitra)
  const isAuspicious = (t: number) => [2, 4, 6, 8, 9].includes(t);
  let taraPts = 0;
  if (isAuspicious(taraFromGroom) && isAuspicious(taraFromBride)) {
    taraPts = 3;
  } else if (isAuspicious(taraFromGroom) || isAuspicious(taraFromBride)) {
    taraPts = 1.5;
  } else {
    taraPts = 0;
  }
  kootas.push({
    id: 'tara',
    name: 'Tara Koota (तारा)',
    nameHindi: 'तारा कूट (भाग्य, स्वास्थ्य एवं दीर्घायु)',
    maxPoints: 3,
    obtainedPoints: taraPts,
    groomValue: `Tara ${taraFromGroom}/9`,
    brideValue: `Tara ${taraFromBride}/9`,
    description: 'Destiny alignment, luck multiplier, and personal well-being.',
    status: taraPts === 3 ? 'EXCELLENT' : taraPts === 1.5 ? 'GOOD' : 'NEEDS_CARE',
    insight: taraPts === 3
      ? 'Ek doosre ke aane se bhagya mein vriddhi aur swasthya mein sakaratmak urja aayegi.'
      : taraPts === 1.5
      ? 'Samanvay theek hai. Milkar prayas karne se har mushkil aasan hogi.'
      : 'Shanti aur patience se decisions lein. Dhyan aur health lifestyle follow karein.',
  });

  // 4. YONI KOOTA (Max 4 Pts) - Physical & Biological Chemistry (14 Animals)
  let yoniPts = 0;
  const isYoniEnemy = YONI_ENEMIES.some(
    ([a, b]) => (groom.yoni === a && bride.yoni === b) || (groom.yoni === b && bride.yoni === a)
  );

  if (groom.yoni === bride.yoni) {
    yoniPts = 4;
  } else if (isYoniEnemy) {
    yoniPts = 0;
  } else {
    // Friendly / Neutral Yoni scoring
    const yoniHarmonies: Record<string, string[]> = {
      Horse: ['Serpent', 'Monkey', 'Deer'],
      Elephant: ['Sheep', 'Cat', 'Mongoose'],
      Sheep: ['Elephant', 'Cow', 'Buffalo'],
      Serpent: ['Horse', 'Cat', 'Rat'],
      Dog: ['Rat', 'Mongoose', 'Monkey'],
      Cat: ['Serpent', 'Monkey', 'Elephant'],
      Rat: ['Serpent', 'Dog', 'Cat'],
      Cow: ['Sheep', 'Deer', 'Elephant'],
      Buffalo: ['Sheep', 'Cow', 'Monkey'],
      Tiger: ['Dog', 'Lion', 'Horse'],
      Deer: ['Horse', 'Cow', 'Dog'],
      Monkey: ['Horse', 'Buffalo', 'Cat'],
      Mongoose: ['Dog', 'Elephant', 'Lion'],
      Lion: ['Tiger', 'Mongoose', 'Dog'],
    };
    if (yoniHarmonies[groom.yoni]?.includes(bride.yoni)) {
      yoniPts = 3;
    } else {
      yoniPts = 2;
    }
  }

  kootas.push({
    id: 'yoni',
    name: 'Yoni Koota (योनि)',
    nameHindi: 'योनि कूट (जैविक अनुकूलता, स्वभाव एवं अंतरंगता)',
    maxPoints: 4,
    obtainedPoints: yoniPts,
    groomValue: groom.yoni,
    brideValue: bride.yoni,
    description: 'Biological chemistry, intimacy, instincts, and affection compatibility.',
    status: yoniPts >= 3 ? 'EXCELLENT' : yoniPts === 2 ? 'GOOD' : 'NEEDS_CARE',
    insight: yoniPts >= 3
      ? `Dono ke animal instincts (${groom.yoni} & ${bride.yoni}) mein zabardast natural chemistry aur understanding hai.`
      : yoniPts === 2
      ? `Santulit chemistry hai. Ek doosre ke comfort aur pace ki izzat karein.`
      : `Instincts alag hain (${groom.yoni} & ${bride.yoni}). Emotional connection aur patience se chemistry aur majboot hogi.`,
  });

  // 5. GRAHA MAITRI (Max 5 Pts) - Planetary Lords Friendship & Mental Harmony
  const gLord = groom.rashiLord;
  const bLord = bride.rashiLord;
  let grahaPts = 0;

  if (gLord === bLord) {
    grahaPts = 5;
  } else {
    const f1 = PLANETARY_FRIENDSHIP[gLord]?.[bLord] ?? 0;
    const f2 = PLANETARY_FRIENDSHIP[bLord]?.[gLord] ?? 0;
    if (f1 === 1 && f2 === 1) grahaPts = 5;
    else if ((f1 === 1 && f2 === 0) || (f1 === 0 && f2 === 1)) grahaPts = 4;
    else if (f1 === 0 && f2 === 0) grahaPts = 3;
    else if ((f1 === 1 && f2 === -1) || (f1 === -1 && f2 === 1)) grahaPts = 1;
    else if ((f1 === 0 && f2 === -1) || (f1 === -1 && f2 === 0)) grahaPts = 0.5;
    else grahaPts = 0;
  }

  kootas.push({
    id: 'graha_maitri',
    name: 'Graha Maitri (ग्रह मैत्री)',
    nameHindi: 'ग्रह मैत्री कूट (राशि स्वामियों की मित्रता एवं मानसिक सामंजस्य)',
    maxPoints: 5,
    obtainedPoints: grahaPts,
    groomValue: `${groom.rashiLord} (${groom.moonSign})`,
    brideValue: `${bride.rashiLord} (${bride.moonSign})`,
    description: 'Planetary friendship of Moon sign lords, intellect, and mental wavelength.',
    status: grahaPts >= 4 ? 'EXCELLENT' : grahaPts >= 3 ? 'GOOD' : 'NEEDS_CARE',
    insight: grahaPts >= 4
      ? `Rashish (${groom.rashiLord} & ${bride.rashiLord}) ke beech prem aur dosti hai. Baatcheet mein gazab ka flow rahega.`
      : grahaPts >= 3
      ? `Madhyam mitrata hai. Shared interests aur hobbies se rishta gehra hoga.`
      : `Vicharon mein matbhed ho sakta hai. Open-mindedness aur empathy se rishta khilega.`,
  });

  // 6. GANA KOOTA (Max 6 Pts) - Temperament & Swabhav (Deva, Manushya, Rakshasa)
  let ganaPts = 0;
  if (groom.gana === bride.gana) {
    ganaPts = 6;
  } else if (
    (groom.gana === 'Deva' && bride.gana === 'Manushya') ||
    (groom.gana === 'Manushya' && bride.gana === 'Deva')
  ) {
    ganaPts = 5; // Very auspicious combination
  } else if (groom.gana === 'Deva' && bride.gana === 'Rakshasa') {
    ganaPts = 1;
  } else if (groom.gana === 'Rakshasa' && bride.gana === 'Deva') {
    ganaPts = 1;
  } else {
    ganaPts = 0; // Manushya - Rakshasa
  }

  kootas.push({
    id: 'gana',
    name: 'Gana Koota (गण)',
    nameHindi: 'गण कूट (स्वभाव, व्यवहार एवं जीवनशैली)',
    maxPoints: 6,
    obtainedPoints: ganaPts,
    groomValue: groom.gana,
    brideValue: bride.gana,
    description: 'Temperament, emotional response, lifestyle, and day-to-day behavior.',
    status: ganaPts >= 5 ? 'EXCELLENT' : ganaPts >= 1 ? 'AVERAGE' : 'NEEDS_CARE',
    insight: ganaPts >= 5
      ? `Dono ke swabhav (${groom.gana} & ${bride.gana}) aapas mein khoobsurti se complement karte hain. Shanti aur harsh ullas rahega.`
      : ganaPts >= 1
      ? `Gana alag hain. Ek thoda calm aur doosra passionate ho sakta hai. Yeh balance relationship ko dynamic banata hai.`
      : `Swabhav mein viprit aakrosh ya difference of approach ho sakta hai. Patience aur cooling down zaroori hai.`,
  });

  // 7. BHAKOOT KOOTA (Max 7 Pts) - Emotional Bonding & Prosperity
  const rDistance1 = ((bride.rashiNumber - groom.rashiNumber + 12) % 12) + 1;
  const rDistance2 = ((groom.rashiNumber - bride.rashiNumber + 12) % 12) + 1;
  let bhakootPts = 0;

  // Auspicious positions: 1/1, 1/7, 3/11, 4/10
  // Inauspicious: 2/12 (Dwidwadasha), 6/8 (Shadashtaka), 5/9 (Navam-Pancham)
  const isGoodBhakoot = [1, 7, 3, 11, 4, 10].includes(rDistance1);
  if (isGoodBhakoot) {
    bhakootPts = 7;
  } else {
    // Exceptions / Dosha cancellations (same lord or friendly lords)
    if (groom.rashiLord === bride.rashiLord || grahaPts >= 4) {
      bhakootPts = 7; // Bhakoot dosha cancelled
    } else {
      bhakootPts = 0;
    }
  }

  kootas.push({
    id: 'bhakoot',
    name: 'Bhakoot Koota (भकूट)',
    nameHindi: 'भकूट कूट (भावनात्मक जुड़ाव, समृद्धि एवं दीर्घकालिक प्रेम)',
    maxPoints: 7,
    obtainedPoints: bhakootPts,
    groomValue: `${groom.moonSign} (${rDistance1})`,
    brideValue: `${bride.moonSign} (${rDistance2})`,
    description: 'Deep emotional closeness, financial growth, and long-term family bonding.',
    status: bhakootPts === 7 ? 'EXCELLENT' : 'NEEDS_CARE',
    insight: bhakootPts === 7
      ? 'Dono ke beech prem, samridhi aur emotional attachment bahut shandar rahega. No Bhakoot Dosha!'
      : 'Bhakoot dosha dhyan dene yogya hai. Financial transparency aur feelings ko express karte rehna helpful hoga.',
  });

  // 8. NADI KOOTA (Max 8 Pts) - Spiritual & Genetic Wavelength (Adi, Madhya, Antya)
  let nadiPts = 0;
  if (groom.nadi !== bride.nadi) {
    nadiPts = 8;
  } else {
    // Check if same nakshatra with different padas / rashis cancels nadi dosha
    if (groom.nakshatraNumber === bride.nakshatraNumber && groom.nakshatraPada !== bride.nakshatraPada) {
      nadiPts = 8;
    } else if (groom.rashiNumber !== bride.rashiNumber) {
      nadiPts = 8; // Rashi difference exception
    } else {
      nadiPts = 0; // Pure Nadi Dosha
    }
  }

  kootas.push({
    id: 'nadi',
    name: 'Nadi Koota (नाड़ी)',
    nameHindi: 'नाड़ी कूट (शारीरिक स्वास्थ्य, ऊर्जा तरंग एवं वंश वृद्धि)',
    maxPoints: 8,
    obtainedPoints: nadiPts,
    groomValue: groom.nadiHindi,
    brideValue: bride.nadiHindi,
    description: 'Genetic compatibility, nervous system rhythm, vitality, and spiritual resonance.',
    status: nadiPts === 8 ? 'EXCELLENT' : 'NEEDS_CARE',
    insight: nadiPts === 8
      ? `Nadi dosha mukt! (${groom.nadiHindi} & ${bride.nadiHindi}). Dono ki energy waves ek doosre ko recharge karengi.`
      : `Dono ki Nadi saman hai (${groom.nadiHindi}). Health conscious lifestyle aur regular meditation se santulan bana rahega.`,
  });

  // TOTAL GUNAS CALCULATION
  const totalGunas = kootas.reduce((sum, k) => sum + k.obtainedPoints, 0);
  const matchPercentage = Math.round((totalGunas / 36) * 100);

  // VERDICT DETERMINATION
  let verdictCategory: 'UTKRISHT' | 'SHUBH' | 'MADHYAM' | 'CHALLENGING' = 'MADHYAM';
  let verdictTitle = '';
  let verdictSubtitle = '';

  if (totalGunas >= 28) {
    verdictCategory = 'UTKRISHT';
    verdictTitle = '🌟 उत्कृष्ठ मिलन (Ultra High Astro Sync)';
    verdictSubtitle = 'A rare, deeply harmonious cosmic connection with profound psychological and emotional synergy.';
  } else if (totalGunas >= 18) {
    verdictCategory = 'SHUBH';
    verdictTitle = '✨ शुभ मिलन (Harmonious & Auspicious Match)';
    verdictSubtitle = 'A solid, balanced union blessed with natural respect, shared values, and strong growth potential.';
  } else if (totalGunas >= 12) {
    verdictCategory = 'MADHYAM';
    verdictTitle = '⚖️ मध्यम मिलन (Moderate Match — Needs Understanding)';
    verdictSubtitle = 'A dynamic relationship that thrives when both partners communicate openly and appreciate differences.';
  } else {
    verdictCategory = 'CHALLENGING';
    verdictTitle = '⚠️ सतर्क मिलन (Contrasting Energies)';
    verdictSubtitle = 'Complementary yet contrasting personalities. Requires conscious empathy and mindful effort.';
  }

  // DYNAMIC SWABHAV & COMPARISONS
  const swabhavComparison = generateSwabhavComparison(groom, bride, totalGunas);
  const similarities = generateSimilarities(groom, bride);
  const differences = generateDifferences(groom, bride);
  const planetarySynergy = generatePlanetarySynergy(groom, bride, grahaPts);
  const doshaAnalysis = generateDoshaAnalysis(groom, bride, nadiPts, bhakootPts);
  const relationshipAdvice = generateRelationshipAdvice(groom, bride, totalGunas);

  return {
    person1: groom,
    person2: bride,
    totalGunas,
    maxGunas: 36,
    matchPercentage,
    verdictCategory,
    verdictTitle,
    verdictSubtitle,
    kootas,
    swabhavComparison,
    similarities,
    differences,
    planetarySynergy,
    doshaAnalysis,
    relationshipAdvice,
    generatedAt: new Date().toISOString(),
  };
}

// -------------------------------------------------------------
// PSYCHOLOGICAL & SWABHAV GENERATORS
// -------------------------------------------------------------

function getSwabhavInsights(
  rashi: string,
  nakshatra: string,
  element: 'Fire' | 'Earth' | 'Air' | 'Water',
  gana: 'Deva' | 'Manushya' | 'Rakshasa'
) {
  const traitsByElement = {
    Fire: ['Utsahi aur Aatmanirbhar', 'Direct aur honest communication', 'Goal-oriented aur passionate', 'Leadership quality'],
    Earth: ['Dhairya aur reliability', 'Practical aur grounded approach', 'Loyal aur trustworthy', 'Sense of responsibility'],
    Air: ['Tez dimaag aur curious soch', 'Social aur friendly nature', 'Vivid imagination aur adaptibility', 'Open mindedness'],
    Water: ['Gehri empathy aur intuition', 'Caring aur protective', 'Bhavuk aur sensitive nature', 'Strong loyalty in love'],
  };

  const summaryByElement = {
    Fire: 'Inka swabhav aatmarakshak, tejaswi aur urjawaan hai. Kisi bhi kaam ko aage badh-chadh kar karna inki aadat hoti hai.',
    Earth: 'Inka swabhav sthir, vishwasniya aur behad suljha hua hai. Yeh baaton se zyada actions par vishwas rakhte hain.',
    Air: 'Inka swabhav vichaarsheel, baatuni aur aazadi pasand karne wala hai. Naye ideas aur conversations se inka dil lagta hai.',
    Water: 'Inka swabhav komal, aatmik aur anubhooti-pradhan hai. Yeh samne wale ke bina bole bhi uski feelings mehsoos kar lete hain.',
  };

  const emotionalStyles = {
    Fire: 'Jaldi express karte hain, dil mein baat nahi rakhte, gussa jaldi aata hai aur utni hi jaldi shaant bhi ho jata hai.',
    Earth: 'Apni feelings ko mature tareeqe se sambhalte hain aur rishton mein security aur safety chahte hain.',
    Air: 'Logic aur samvaad ke zariye emotions ko process karte hain; inhein space aur intellectual connection pasand hai.',
    Water: 'Gehra emotional attachment banate hain aur dil se rishte nibhane par yaqeen karte hain.',
  };

  const commStyles = {
    Deva: 'Shant, prem-purna aur samjhaute wali baatcheet.',
    Manushya: 'Vyavaharik, santulit aur realistic baatcheet.',
    Rakshasa: 'Nidarr, bebaak aur teekhi clarity wali baatcheet.',
  };

  const strengths = [
    `Rashi ${rashi} ka prabhav: Aatmasamman aur clarity of purpose`,
    `Nakshatra ${nakshatra}: Creative approach aur mushkil waqt mein sahas`,
    `Tatva (${element}): Rishte ko samarpit rehne ka jazba`,
  ];

  const vulns = [
    element === 'Fire' ? 'Khabar na hone par impulsive decisions lena' : element === 'Water' ? 'Overthinking aur zyada sensitive ho jana' : element === 'Air' ? 'Routine se jaldi restless ho jana' : 'Changes ko aasaani se accept na karna',
  ];

  return {
    traits: traitsByElement[element],
    summary: summaryByElement[element],
    emotionalStyle: emotionalStyles[element],
    commStyle: commStyles[gana],
    strengths,
    vulns,
  };
}

function generateSwabhavComparison(p1: AstroProfile, p2: AstroProfile, totalGunas: number) {
  const p1Desc = `${p1.name} (${p1.rashiHindi} - ${p1.elementHindi} Tatva): ${p1.swabhavSummary} Inka Gana '${p1.gana}' hone se inka communication style kaafi suljha hua aur clear hai.`;
  const p2Desc = `${p2.name} (${p2.rashiHindi} - ${p2.elementHindi} Tatva): ${p2.swabhavSummary} Inka Gana '${p2.gana}' hone se yeh rishte mein ek mazboot stambh ki tarah stand karte hain.`;

  let dynamic = '';
  if (p1.element === p2.element) {
    dynamic = `Dono ka Tatva ek jaisa (${p1.element}) hai! Is wajah se dono ki wavelength, likes-dislikes aur life priorities lagbhag mirror karti hain.`;
  } else if (
    (p1.element === 'Fire' && p2.element === 'Air') ||
    (p1.element === 'Air' && p2.element === 'Fire') ||
    (p1.element === 'Earth' && p2.element === 'Water') ||
    (p1.element === 'Water' && p2.element === 'Earth')
  ) {
    dynamic = `Yeh 'Complementary Elements' (${p1.element} + ${p2.element}) ka khoobsurat sangam hai. Ek partner ki urja doosre partner ko nurture karti hai aur guide karti hai.`;
  } else {
    dynamic = `Dono ke Tatva alag (${p1.element} aur ${p2.element}) hain, jo rishte mein ek anokha balance banate hain — ek practical rehta hai toh doosra visionary!`;
  }

  const conflictStyle = `Jab matbhed ho: ${p1.name} ${p1.emotionalStyle} Jabki ${p2.name} ${p2.emotionalStyle} Dono ko ek-doosre ko thoda cooling-off time dena chahiye.`;
  const intimacyBond = `Aatmik aur dilon ke judav ke mamle mein dono ka score ${totalGunas}/36 gunon ke sath ek majboot aadharsheela (foundation) pesh karta hai.`;

  return {
    person1Swabhav: p1Desc,
    person2Swabhav: p2Desc,
    dynamicAnalysis: dynamic,
    conflictResolutionStyle: conflictStyle,
    intimacyAndEmotionalBond: intimacyBond,
  };
}

function generateSimilarities(p1: AstroProfile, p2: AstroProfile): string[] {
  const sims: string[] = [];

  if (p1.element === p2.element) {
    sims.push(`🔥 Saman Tatva (${p1.elementHindi}): Dono ke basic life goals aur decision lene ka tarika ek jaisa hai.`);
  } else {
    sims.push(`🤝 Harmonious Elements: ${p1.name} ka ${p1.element} aur ${p2.name} ka ${p2.element} milkar ek complete ecosystem banate hain.`);
  }

  if (p1.gana === p2.gana) {
    sims.push(`✨ Saman Gana (${p1.gana}): Daily habits, moral values aur standard of living ke bare mein vichar mel khate hain.`);
  } else {
    sims.push(`⚖️ Complementary Gana: Ek dusre ki kamiyon ko pura karne ka natural balance maujood hai.`);
  }

  if (p1.rashiLord === p2.rashiLord) {
    sims.push(`🪐 Saman Rashi Swami (${p1.rashiLord}): Dono ke dimaag ki frequency aur sense of humor kaafi milta-julta hai.`);
  } else {
    sims.push(`🧠 Planetary Synergy: ${p1.rashiLord} aur ${p2.rashiLord} dono ek dusre ko appreciate karte hain.`);
  }

  sims.push(`💖 Loyalty & Commitment: Dono apne rishte ko dil se nibhane aur family values ko aage rakhne par bharosa karte hain.`);
  sims.push(`🌟 Mutual Respect: Dono ek doosre ke personal space aur dreams ko acknowledge karte hain.`);

  return sims;
}

function generateDifferences(p1: AstroProfile, p2: AstroProfile): string[] {
  const diffs: string[] = [];

  diffs.push(`🗣️ Communication Rhythm: ${p1.name} ${p1.emotionalStyle.split(',')[0]} jabki ${p2.name} ${p2.emotionalStyle.split(',')[0]}.`);
  diffs.push(`⚡ Action vs Patience: Ek partner decisions thodi tezi se lena chahta hai jabki doosra har pehlu ko deeply evaluate karta hai.`);
  diffs.push(`🎯 Stress Response: Mushkil waqt mein ek partner shanti ya akelepan mein sochta hai, jabki doosra baat karke hal nikalna chahta hai.`);

  return diffs;
}

function generatePlanetarySynergy(p1: AstroProfile, p2: AstroProfile, grahaPts: number) {
  return {
    moonFriendship: grahaPts >= 4
      ? `Param Mitra (${p1.rashiLord} ⚡ ${p2.rashiLord}) — Moon lords support each other enthusiastically.`
      : `Santulit Maitri — Moon lords maintain respectful understanding.`,
    elementHarmony: `${p1.element} + ${p2.element} Synergy (Astrological blend of ${p1.elementHindi} and ${p2.elementHindi}).`,
    marsSynergy: (p1.isManglik === p2.isManglik)
      ? `Balanced Mars Wave: Dono ka Mangal status compatible hai (${p1.isManglik ? 'Both Manglik' : 'Both Non-Manglik'}). Energy levels match!`
      : `Harmonized Mars Influence: Ek partner ka passionate drive doosre ke calming nature ke sath balance banata hai.`,
    spiritualWavelength: `Nakshatras ${p1.nakshatra} (Pada ${p1.nakshatraPada}) & ${p2.nakshatra} (Pada ${p2.nakshatraPada}) generate continuous positive aura.`,
  };
}

function generateDoshaAnalysis(p1: AstroProfile, p2: AstroProfile, nadiPts: number, bhakootPts: number) {
  const remedies: string[] = [];

  if (nadiPts === 8 && bhakootPts === 7) {
    remedies.push('✅ No Major Dosha Detected! Kundali is inherently balanced and free from Nadi or Bhakoot obstacles.');
  }

  if (nadiPts === 0) {
    remedies.push('🌿 Nadi Dosha Advice: Dono health aur nutrition ka dhyan rakhein, yoga/pranayama karein aur Mahamrityunjaya jaap shubh mana jata hai.');
  }

  if (bhakootPts === 0) {
    remedies.push('💰 Bhakoot Advice: Financial planning transparent rakhein aur aapas mein kisi bhi baat ko dabaye bina share karein.');
  }

  if (p1.isManglik !== p2.isManglik) {
    remedies.push('🔴 Mars Balancing Tip: Ek doosre ke gusse ke waqt shaant rahein aur daily communication mein respectful tone banaye rakhein.');
  }

  remedies.push('✨ Daily Harmony Rule: Din mein kam se kam 15 minute bina kisi phone ya screen ke aapas mein dil kholkar baatein karein.');

  return {
    manglikCheck: (p1.isManglik && p2.isManglik)
      ? 'Dono Manglik hain (Dono ka prabhav aapas mein nullify ho jata hai - Very Auspicious).'
      : (!p1.isManglik && !p2.isManglik)
      ? 'Dono Non-Manglik hain (No Mars affliction).'
      : 'Ek partner Manglik hai — gentle understanding aur calmness se poori tarah anukool hai.',
    nadiDosha: nadiPts === 8 ? 'Nadi Dosha Mukt (8/8 Gunas - Optimal Genetic & Soul Synergy)' : 'Saman Nadi (Mutual Care & Healthy Lifestyle recommended)',
    bhakootDosha: bhakootPts === 7 ? 'Bhakoot Dosha Mukt (7/7 Gunas - Great Emotional & Financial Bond)' : 'Bhakoot Factor present (Open communication brings harmony)',
    remediesAndAdvice: remedies,
  };
}

function generateRelationshipAdvice(p1: AstroProfile, p2: AstroProfile, totalGunas: number): string[] {
  const tips: string[] = [
    `👑 **Trust is Paramount**: ${p1.name} aur ${p2.name} ko ek-doosre par vishwas aur space dena chahiye.`,
    `💬 **Express with Love**: Kabhi bhi assumption na banayein; seedhe aur pyaar se baatein share karein.`,
    `🎯 **Shared Milestones**: Milkar naye goals aur hobbies explore karein jisse connection fresh rahe.`,
  ];

  if (totalGunas >= 25) {
    tips.push('🚀 **Cosmic Synergy**: Aapka match natural aur deep hai. Ek doosre ki taqat bano aur aage badho!');
  } else {
    tips.push('🌱 **Patience & Compassion**: Har rishta roz ke chote-chote pyaar bhare koshishon se khilta hai.');
  }

  return tips;
}
