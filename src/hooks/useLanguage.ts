import { useState, useEffect } from 'react';
import { Language } from '../types';

const languages: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ur', name: 'اردو', flag: '🇵🇰' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' }
];

export const useLanguage = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language['code']>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language['code'];
    if (savedLanguage && languages.find(lang => lang.code === savedLanguage)) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('language', currentLanguage);
    document.documentElement.dir = currentLanguage === 'ar' || currentLanguage === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  const changeLanguage = (langCode: Language['code']) => {
    setCurrentLanguage(langCode);
  };

  return {
    currentLanguage,
    changeLanguage,
    languages,
    isRTL: currentLanguage === 'ar' || currentLanguage === 'ur'
  };
};