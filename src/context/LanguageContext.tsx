import React, { createContext, useContext, useState, useEffect } from 'react';
import { MAJOR_LANGUAGES, LanguageCode, LanguageItem } from '../i18n/languages';
import { TRANSLATIONS, TranslationDictionary } from '../i18n/translations';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationDictionary;
  languages: LanguageItem[];
  currentLanguageItem: LanguageItem;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    if (typeof window === 'undefined') return 'en';

    // 1. Check path prefix (e.g. /vi/bmi, /ja/basic, /en/bmi)
    const pathParts = window.location.pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
    const firstSegment = pathParts[0]?.toLowerCase();

    // If URL still contains /en prefix, strip /en from browser URL cleanly and use English
    if (firstSegment === 'en') {
      const rest = pathParts.slice(1).join('/');
      const targetPath = !rest || rest === 'basic' ? '/' : `/${rest}`;
      const search = window.location.search || '';
      window.history.replaceState({ lang: 'en', toolId: rest || 'basic' }, '', `${targetPath}${search}`);
      return 'en';
    }

    if (firstSegment && firstSegment !== 'en' && TRANSLATIONS[firstSegment as LanguageCode]) {
      return firstSegment as LanguageCode;
    }

    // 2. Check explicit query param ?lang=xx
    const urlParams = new URLSearchParams(window.location.search);
    const paramLang = urlParams.get('lang')?.toLowerCase() as LanguageCode;
    if (paramLang && TRANSLATIONS[paramLang]) {
      return paramLang;
    }

    // 3. Root URLs (/ or /toolId without language prefix) always default to English
    return 'en';
  });

  const setLanguage = (lang: LanguageCode) => {
    if (TRANSLATIONS[lang]) {
      setLanguageState(lang);
      localStorage.setItem('ac_studio_calc_lang', lang);

      // Cleanly update URL path: English uses / or /toolId; other languages use /lang/ or /lang/toolId
      if (typeof window !== 'undefined') {
        const pathParts = window.location.pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
        let toolPart = 'basic';

        if (pathParts.length >= 2) {
          toolPart = pathParts[1];
        } else if (pathParts.length === 1) {
          if (TRANSLATIONS[pathParts[0].toLowerCase() as LanguageCode]) {
            toolPart = 'basic';
          } else {
            toolPart = pathParts[0];
          }
        }

        const newPath = lang === 'en'
          ? (toolPart === 'basic' ? '/' : `/${toolPart}`)
          : (toolPart === 'basic' ? `/${lang}/` : `/${lang}/${toolPart}`);
        const search = window.location.search || '';
        window.history.pushState({ lang, toolId: toolPart }, '', `${newPath}${search}`);
        window.dispatchEvent(new Event('popstate'));
      }
    }
  };

  const currentLanguageItem = MAJOR_LANGUAGES.find(l => l.code === language) || MAJOR_LANGUAGES[0];
  const isRTL = currentLanguageItem.dir === 'rtl';

  useEffect(() => {
    // Update HTML tag attributes for SEO & Accessibility
    document.documentElement.lang = language;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  }, [language, isRTL]);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: TRANSLATIONS[language] || TRANSLATIONS.en,
    languages: MAJOR_LANGUAGES,
    currentLanguageItem,
    isRTL
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
