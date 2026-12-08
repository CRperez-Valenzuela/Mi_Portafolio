import type { Language } from '../types';

/** Clave de localStorage donde se guarda el idioma elegido. */
export const LANGUAGE_STORAGE_KEY = 'language';

export const DEFAULT_LANGUAGE: Language = 'es';

const isLanguage = (value: string | undefined): value is Language =>
  value === 'es' || value === 'en';

/** Normaliza cualquier código de i18next ("en-US", undefined...) a `Language`. */
export const toLanguage = (value: string | null | undefined): Language => {
  const base = value?.slice(0, 2);
  return isLanguage(base) ? base : DEFAULT_LANGUAGE;
};

/** Idioma guardado; si localStorage no está disponible o tiene basura, usa el predeterminado. */
export const getStoredLanguage = (): Language => {
  try {
    return toLanguage(localStorage.getItem(LANGUAGE_STORAGE_KEY));
  } catch {
    return DEFAULT_LANGUAGE;
  }
};

export const storeLanguage = (language: Language): void => {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Modo privado o almacenamiento bloqueado: el idioma solo dura la sesión.
  }
};
