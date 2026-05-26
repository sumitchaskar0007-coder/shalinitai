import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AppContext = createContext(null);

const FONT_SIZES = { small: 14, medium: 16, large: 18 };

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('pcmc-dark');
    return saved ? JSON.parse(saved) : false;
  });
  const [fontSize, setFontSize] = useState(() => {
    return localStorage.getItem('pcmc-font') || 'medium';
  });
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('pcmc-lang') || 'mr';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('pcmc-dark', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.style.fontSize = `${FONT_SIZES[fontSize]}px`;
    localStorage.setItem('pcmc-font', fontSize);
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('pcmc-lang', language);
  }, [language]);

  const increaseFont = () => {
    setFontSize((prev) => (prev === 'small' ? 'medium' : prev === 'medium' ? 'large' : 'large'));
  };

  const decreaseFont = () => {
    setFontSize((prev) => (prev === 'large' ? 'medium' : prev === 'medium' ? 'small' : 'small'));
  };

  const resetFont = () => setFontSize('medium');

  const value = useMemo(
    () => ({
      darkMode,
      setDarkMode,
      toggleDarkMode: () => setDarkMode((d) => !d),
      fontSize,
      increaseFont,
      decreaseFont,
      resetFont,
      language,
      setLanguage,
      t: (en, mr) => (language === 'mr' ? mr : en),
      /** Pick bilingual field: l({ en: '...', mr: '...' }) */
      l: (obj) => {
        if (!obj) return '';
        if (typeof obj === 'string') return obj;
        return language === 'mr' ? (obj.mr ?? obj.en ?? '') : (obj.en ?? obj.mr ?? '');
      },
    }),
    [darkMode, fontSize, language]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
