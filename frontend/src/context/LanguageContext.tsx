import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'hi';

export interface Translations {
  // Nav
  navHowToPlay: string;
  navAboutUs: string;
  navHome: string;
  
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

  // Footer
  footerMindsSynced: string;
  footerRights: string;
}

const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    navHowToPlay: '🎮 HOW TO PLAY',
    navAboutUs: '💡 ABOUT US',
    navHome: '⚡ HOME',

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

    footerMindsSynced: 'Minds Synced',
    footerRights: 'SYNQ Technologies. All rights reserved. • Zero tracking • Pure connection',
  },
  hi: {
    navHowToPlay: '🎮 खेलने का तरीका',
    navAboutUs: '💡 हमारे बारे में',
    navHome: '⚡ होम',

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
