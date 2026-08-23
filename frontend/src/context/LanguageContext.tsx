import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'hi';

export interface Translations {
  // Nav
  navHowToPlay: string;
  navAboutUs: string;
  navHome: string;
  
  // Mode headers
  mode1Tag: string;
  mode1Title: string;
  mode1Sub: string;
  mode2Tag: string;
  mode2Title: string;
  mode2Sub: string;

  // Game tabs
  tabCreate: string;
  tabJoin: string;
  yourNameLabel: string;
  yourNamePlaceholder: string;
  nicknameHint: string;
  genderLabel: string;
  genderMale: string;
  genderFemale: string;
  genderOther: string;
  createBtn: string;
  joinBtn: string;
  roomCodeLabel: string;
  roomCodeHint: string;

  // Kundali
  kundaliTitle: string;
  kundaliVerified: string;
  person1Title: string;
  person2Title: string;
  person1Subtitle: string;
  person2Subtitle: string;
  p1NameLabel: string;
  p2NameLabel: string;
  dobLabel: string;
  tobLabel: string;
  tobHint: string;
  cityLabel: string;
  cityPlaceholder: string;
  continueToPartner: string;
  backToPerson1: string;
  calcMatchBtn: string;
  calcMatchBtnLoading: string;

  // Footer
  footerDesc: string;
  footerMindsSynced: string;
  footerRights: string;
}

const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    navHowToPlay: '🎮 HOW TO PLAY',
    navAboutUs: '💡 ABOUT US',
    navHome: '⚡ HOME',

    mode1Tag: 'MODE 1 • LIVE MULTIPLAYER',
    mode1Title: 'THIS ⚡ THAT Instinct Game',
    mode1Sub: 'Play live with a friend or partner to test raw synchronicity in real-time!',
    mode2Tag: 'MODE 2 • ASTRO MATCHMAKER',
    mode2Title: 'Vedic Kundali Milan (36-Gunas)',
    mode2Sub: 'Enter both birth details to calculate authentic 36-Gun horoscope match & Swabhav sync.',

    tabCreate: '⚡ CREATE ROOM',
    tabJoin: '🎮 JOIN ROOM',
    yourNameLabel: 'Your Name',
    yourNamePlaceholder: 'e.g. Rahul / Priya',
    nicknameHint: 'Nickname / Real Name',
    genderLabel: 'Select Your Gender:',
    genderMale: '👨 Male',
    genderFemale: '👩 Female',
    genderOther: '⚡ Other',
    createBtn: '⚡ CREATE ROOM',
    joinBtn: '🎮 JOIN ROOM',
    roomCodeLabel: 'Room Code',
    roomCodeHint: '4-Letter Code',

    kundaliTitle: 'KUNDALI MATCHMAKER',
    kundaliVerified: '✨ 36-Gun Vedic Sync',
    person1Title: '✨ Enter Your Birth Details',
    person2Title: '💖 Enter Partner\'s Birth Details',
    person1Subtitle: 'You / Aap',
    person2Subtitle: 'Partner / Saathi',
    p1NameLabel: 'Your Full Name',
    p2NameLabel: 'Partner\'s Full Name',
    dobLabel: 'Birth Date (DOB)',
    tobLabel: 'Birth Time (TOB)',
    tobHint: '24h / Approx',
    cityLabel: 'Birth Location / City',
    cityPlaceholder: 'Type city e.g. Delhi, Mumbai, London...',
    continueToPartner: '➡️ Continue to Partner Details',
    backToPerson1: '⬅️ Back to Person 1',
    calcMatchBtn: '✨ KUNDALI MILAN KAREIN (MATCH HOROSCOPES)',
    calcMatchBtnLoading: 'Calculating Astronomical Positions...',

    footerDesc: 'India\'s modern psychology & astrological compatibility platform. Real instinct synchronization and authentic 36-Gun Vedic matchmaking.',
    footerMindsSynced: 'Minds Synced',
    footerRights: 'SYNQ Technologies. All rights reserved. • Zero tracking • Pure connection',
  },
  hi: {
    navHowToPlay: '🎮 खेलने का तरीका',
    navAboutUs: '💡 हमारे बारे में',
    navHome: '⚡ होम',

    mode1Tag: 'मोड 1 • लाइव मल्टीप्लेयर',
    mode1Title: 'THIS ⚡ THAT इंस्टिंक्ट गेम',
    mode1Sub: 'अपने दोस्त या पार्टनर के साथ रियल-टाइम में माइंड सिंक और सोच टेस्ट करें!',
    mode2Tag: 'मोड 2 • वैदिक कुंडली मिलान',
    mode2Title: 'वैदिक कुंडली मिलान (36-गुण)',
    mode2Sub: 'दोनों की जन्म तिथि और समय डालकर सटीक 36-गुण मिलान और स्वभाव विश्लेषण देखें।',

    tabCreate: '⚡ रूम बनाएं',
    tabJoin: '🎮 रूम जॉइन करें',
    yourNameLabel: 'आपका नाम',
    yourNamePlaceholder: 'उदा. राहुल / प्रिया',
    nicknameHint: 'निकनेम या असली नाम',
    genderLabel: 'जेंडर चुनें:',
    genderMale: '👨 पुरुष',
    genderFemale: '👩 महिला',
    genderOther: '⚡ अन्य',
    createBtn: '⚡ नया रूम बनाएं',
    joinBtn: '🎮 रूम जॉइन करें',
    roomCodeLabel: 'रूम कोड',
    roomCodeHint: '4-अक्षर का कोड',

    kundaliTitle: 'कुंडली मैचमेकर',
    kundaliVerified: '✨ 36-गुण वैदिक सिंक',
    person1Title: '✨ अपनी जन्म जानकारी भरें',
    person2Title: '💖 साथी की जन्म जानकारी भरें',
    person1Subtitle: 'आप (Person 1)',
    person2Subtitle: 'पार्टनर (Person 2)',
    p1NameLabel: 'आपका पूरा नाम',
    p2NameLabel: 'पार्टनर का पूरा नाम',
    dobLabel: 'जन्म तिथि (DOB)',
    tobLabel: 'जन्म समय (TOB)',
    tobHint: '24 घंटे / अनुमानित',
    cityLabel: 'जन्म स्थान / शहर',
    cityPlaceholder: 'शहर खोजें जैसे दिल्ली, मुंबई, जयपुर...',
    continueToPartner: '➡️ पार्टनर की जानकारी भरें',
    backToPerson1: '⬅️ अपनी जानकारी पर लौटें',
    calcMatchBtn: '✨ कुंडली मिलान करें (MATCH HOROSCOPES)',
    calcMatchBtnLoading: 'खगोलीय गणना की जा रही है...',

    footerDesc: 'भारत का आधुनिक साइकोलॉजी एवं वैदिक कुंडली मैचमेकिंग प्लेटफॉर्म। सटीक 36-गुण एवं स्वभाव सिंक।',
    footerMindsSynced: 'दिमाग जुड़े',
    footerRights: 'SYNQ Technologies. सर्वाधिकार सुरक्षित • पूर्णतः सुरक्षित एवं निजी',
  },
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('synq_lang');
      return saved === 'hi' || saved === 'en' ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('synq_lang', newLang);
    } catch {}
  };

  const toggleLang = () => {
    setLang(lang === 'en' ? 'hi' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
