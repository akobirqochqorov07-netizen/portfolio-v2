'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import enJson from '../../messages/en.json';
import uzJson from '../../messages/uz.json';
import ruJson from '../../messages/ru.json';
import { runLiquidWaveTransition } from '@/lib/liquidWaveLanguage';

export type AkobirLang = 'uz' | 'ru' | 'en';
export type AkobirDict = typeof enJson.akobirPortfolio;

const DICTS: Record<AkobirLang, AkobirDict> = {
  en: enJson.akobirPortfolio,
  uz: uzJson.akobirPortfolio,
  ru: ruJson.akobirPortfolio,
};

interface LangContextValue {
  lang: AkobirLang;
  t: AkobirDict;
  switchLanguage: (next: AkobirLang, originX: number, originY: number) => void;
}

const AkobirLangContext = createContext<LangContextValue | null>(null);

export function AkobirLangProvider({
  initialLang,
  children,
}: {
  initialLang: AkobirLang;
  children: React.ReactNode;
}) {
  const [lang, setLang] = useState<AkobirLang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const switchLanguage = useCallback(
    (next: AkobirLang, originX: number, originY: number) => {
      if (next === lang) return;
      try {
        document.cookie = `akobir-lang=${next}; path=/; max-age=31536000; SameSite=Lax`;
      } catch {
        // Ignore cookie errors
      }
      document.documentElement.lang = next;
      runLiquidWaveTransition(
        originX,
        originY,
        () => {
          setLang(next);
        },
        next,
        lang,
      );
    },
    [lang],
  );

  return (
    <AkobirLangContext.Provider value={{ lang, t: DICTS[lang], switchLanguage }}>
      {children}
    </AkobirLangContext.Provider>
  );
}

export function useAkobirLang() {
  const ctx = useContext(AkobirLangContext);
  if (!ctx) throw new Error('useAkobirLang must be used inside AkobirLangProvider');
  return ctx;
}
