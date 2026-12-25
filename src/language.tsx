import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
import { en } from './text/en';
import { ms } from './text/ms';
import { zh } from './text/zh';

/** To add a language, translate en.ts, add it here, and name the food in menu.ts. */
export const TEXTS = { en, ms, zh };

export type Language = keyof typeof TEXTS;

const LanguageContext = createContext({
  language: 'en' as Language,
  setLanguage: (_language: Language) => {},
});

/** Remembers the chosen language for everything inside it. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  // Screen readers use this to pick their voice, and browsers to pick a font.
  useEffect(() => {
    document.documentElement.lang = TEXTS[language].locale;
  }, [language]);

  return <LanguageContext value={{ language, setLanguage }}>{children}</LanguageContext>;
}

/** Every component gets its words from here. */
export function useLanguage() {
  const { language, setLanguage } = useContext(LanguageContext);
  return { language, setLanguage, text: TEXTS[language] };
}
