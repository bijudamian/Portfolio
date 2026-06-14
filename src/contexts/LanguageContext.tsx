import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, LangCode, LANGUAGES } from '../lib/i18n';

interface LanguageContextType {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  t: (key: string) => any;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: () => '',
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<LangCode>('en');

  // Initialization
  useEffect(() => {
    let defaultLang = localStorage.getItem('bd_lang') as LangCode;
    
    if (!defaultLang || !translations[defaultLang]) {
      const navLangStr = navigator.language.split('-')[0].toLowerCase();
      if (translations[navLangStr as LangCode]) {
        defaultLang = navLangStr as LangCode;
      } else {
        defaultLang = 'en';
      }
    }
    setLang(defaultLang);
  }, []);

  // Update HTML Element
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('bd_lang', lang);
  }, [lang]);

  const t = (keyStr: string): any => {
    const keys = keyStr.split('.');
    let val = translations[lang];
    for (const k of keys) {
      if (val === undefined) break;
      val = val[k];
    }
    return val !== undefined ? val : keyStr;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
