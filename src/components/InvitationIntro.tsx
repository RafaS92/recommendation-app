import { messages, type Language } from '../i18n'

export function InvitationIntro({ language }: { language: Language }) {
  const copy = messages[language]

  return (
    <section className="invitation-intro" aria-labelledby="invitation-title">
      <p className="eyebrow">
        {copy.welcome}
        <img src="/taco-min.png" alt="" width="24" height="24" />
      </p>
      <h1 id="invitation-title">{copy.heading.slice(0, -1)}<span>{copy.heading.slice(-1)}</span></h1>
      <p className="greeting">{copy.introduction}</p>
      <img
        className="rafa-illustration"
        src="/Software Engineer at a Triple-Monitor Desk (1).png"
        alt=""
        width="1536"
        height="1024"
      />
    </section>
  )
}
