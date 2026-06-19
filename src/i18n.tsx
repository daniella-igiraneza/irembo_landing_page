import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from './locales/en.json';
import fr from './locales/fr.json';
import rw from './locales/rw.json';

type LangName = 'English' | 'Francais' | 'Kinyarwanda';

const mapping: Record<LangName, any> = {
  English: en,
  Francais: fr,
  Kinyarwanda: rw,
};

const KEY = 'i18n_lang';

const I18nContext = createContext<{
  language: LangName;
  setLanguage: (l: LangName) => void;
  t: (key: string) => string;
}>({
  language: 'English',
  setLanguage: () => {},
  t: (k) => k,
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LangName>(() => {
    try {
      const v = localStorage.getItem(KEY) as LangName | null;
      return v || 'English';
    } catch (e) {
      return 'English';
    }
  });

  useEffect(() => {
    try { localStorage.setItem(KEY, language); } catch (e) {}
  }, [language]);

  const setLanguage = (l: LangName) => setLanguageState(l);

  const t = useMemo(() => {
    return (key: string) => {
      const dict = mapping[language] || mapping['English'];
      return (dict && dict[key]) || (mapping['English'] && mapping['English'][key]) || key;
    };
  }, [language]);

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useTranslation = () => useContext(I18nContext);

export default I18nContext;
