"use client";
import { useState, useEffect, useCallback } from 'react';
import { TRANSLATIONS } from '@/app/lib/translations';

const LANG_EVENT = 'faroty-lang-change';

export function useTranslations() {
  const [lang, setLang] = useState('fr');

  useEffect(() => {
    const saved = localStorage.getItem('faroty-lang') || 'fr';
    setLang(saved);
    document.documentElement.lang = saved === 'fr' ? 'fr' : 'en';
  }, []);

  useEffect(() => {
    const onStorage = () => {
      const saved = localStorage.getItem('faroty-lang') || 'fr';
      setLang(saved);
    };
    const onCustom = (e: Event) => {
      const customEvent = e as CustomEvent;
      setLang(customEvent.detail || 'fr');
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener(LANG_EVENT, onCustom);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(LANG_EVENT, onCustom);
    };
  }, []);

  const t = useCallback((key: string) => {
    return TRANSLATIONS[lang]?.[key] || TRANSLATIONS['fr']?.[key] || key;
  }, [lang]);

  return { lang, t };
}
