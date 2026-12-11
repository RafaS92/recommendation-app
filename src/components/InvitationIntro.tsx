import { messages, type Language } from '../i18n'

export function InvitationIntro({ language }: { language: Language }) {
  const copy = messages[language]

  return (
    <section className="invitation-intro" aria-labelledby="invitation-title">
      <p className="eyebrow">{copy.welcome}</p>
      <h1 id="invitation-title">{copy.heading}<span>.</span></h1>
      <p className="greeting">{copy.introduction}</p>
      <div className="quote-art" aria-hidden="true">
        <div className="quote-orbit" />
        <span className="quote-mark">“</span>
      </div>
    </section>
  )
}
