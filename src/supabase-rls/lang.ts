// Language decision for the Supabase RLS pages. Pure: no DOM access here, so it can be
// tested with plain node. English is the default; Spanish only when the visitor's first
// browser language is Spanish or when they picked it with the EN | ES toggle.
export type Lang = 'en' | 'es';

export const LANG_KEY = 'pulso-lang';

export const PAGE_PATH: Record<Lang, string> = {
  en: '/en/supabase-rls/',
  es: '/es/supabase-rls/',
};

export function isLang(value: unknown): value is Lang {
  return value === 'en' || value === 'es';
}

export function pickLang(stored: string | null, languages: readonly string[]): Lang {
  if (isLang(stored)) return stored;
  const first = languages[0] ?? '';
  return /^es(-|$)/i.test(first) ? 'es' : 'en';
}

// localStorage can throw (blocked storage, some private modes): treat that as "no choice".
export function readStoredLang(): string | null {
  try {
    return window.localStorage.getItem(LANG_KEY);
  } catch {
    return null;
  }
}

export function storeLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Storage unavailable: the link still navigates, the choice just is not remembered.
  }
}

export function browserLanguages(): readonly string[] {
  if (navigator.languages && navigator.languages.length > 0) return navigator.languages;
  return navigator.language ? [navigator.language] : [];
}
