import React, { createContext, useContext, useState, useCallback } from 'react';
import en from './locales/en';
import hi from './locales/hi';
import mr from './locales/mr';
import ta from './locales/ta';
import te from './locales/te';

const translations = { en, hi, mr, ta, te };

export const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
  { code: 'mr', label: 'Marathi', native: 'मराठी', flag: '🇮🇳' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
];

// Maps language codes to speech synthesis lang codes
export const SPEECH_LANG_MAP = {
  en: 'en-IN',
  hi: 'hi-IN',
  mr: 'mr-IN',
  ta: 'ta-IN',
  te: 'te-IN',
};

const LanguageContext = createContext();

/**
 * Deep access a nested object by dot-separated key
 * e.g. getNestedValue(obj, 'landing.stats.livesSaved')
 */
function getNestedValue(obj, key) {
  return key.split('.').reduce((acc, part) => acc?.[part], obj);
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem('resqtech-lang') || 'en';
    } catch {
      return 'en';
    }
  });

  const changeLanguage = useCallback((lang) => {
    setLanguage(lang);
    try {
      localStorage.setItem('resqtech-lang', lang);
    } catch {
      // localStorage not available
    }
  }, []);

  /**
   * Translation function: t('landing.stats.livesSaved')
   * Falls back to English if key not found in current language
   */
  const t = useCallback((key) => {
    const currentTranslations = translations[language] || translations.en;
    const value = getNestedValue(currentTranslations, key);
    if (value !== undefined) return value;
    // Fallback to English
    const fallback = getNestedValue(translations.en, key);
    if (fallback !== undefined) return fallback;
    // Return key itself as last resort
    return key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * Hook to access translations and language utilities
 * Usage: const { t, language, changeLanguage } = useTranslation();
 */
export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
}

export default LanguageContext;
