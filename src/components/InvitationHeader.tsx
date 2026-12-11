import { messages, type Language } from '../i18n'

type InvitationHeaderProps = {
  language: Language
  onLanguageChange: (language: Language) => void
}

export function InvitationHeader({ language, onLanguageChange }: InvitationHeaderProps) {
  return (
    <header className="masthead">
      <div className="page-width masthead-inner">
        <button
          className="language-switch"
          type="button"
          aria-label={messages[language].switchLanguage}
          onClick={() => onLanguageChange(language === 'en' ? 'es' : 'en')}
        >
          <span aria-hidden="true" className={language === 'en' ? 'active-language' : undefined}>EN</span>
          <span aria-hidden="true" className={language === 'es' ? 'active-language' : undefined}>ES</span>
        </button>
      </div>
    </header>
  )
}
