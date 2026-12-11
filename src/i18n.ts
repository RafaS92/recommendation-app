import en from './locales/en.json'
import es from './locales/es.json'

export type Language = 'en' | 'es'

export const messages: Record<Language, typeof en> = { en, es }

const languageKey = 'recommendation-app.language'

export function getSavedLanguage(): Language {
  try {
    return localStorage.getItem(languageKey) === 'es' ? 'es' : 'en'
  } catch {
    return 'en'
  }
}

export function saveLanguage(language: Language) {
  try {
    localStorage.setItem(languageKey, language)
  } catch {
    // The switch still works if the browser blocks persistent storage.
  }
}
