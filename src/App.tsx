import { useEffect, useState } from 'react'
import { InvitationHeader } from './components/InvitationHeader'
import { InvitationIntro } from './components/InvitationIntro'
import { RecommendationForm } from './components/RecommendationForm'
import { getSavedLanguage, messages, saveLanguage } from './i18n'

export default function App() {
  const [language, setLanguage] = useState(getSavedLanguage)
  const { documentTitle } = messages[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = documentTitle
    saveLanguage(language)
  }, [language, documentTitle])

  return (
    <>
      <InvitationHeader language={language} onLanguageChange={setLanguage} />

      <main className="page-width invitation">
        <InvitationIntro language={language} />
        <RecommendationForm language={language} />
      </main>
    </>
  )
}
