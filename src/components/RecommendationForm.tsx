import { messages, type Language } from '../i18n'

export function RecommendationForm({ language }: { language: Language }) {
  const copy = messages[language]

  return (
    <form className="recommendation-form" onSubmit={(event) => event.preventDefault()}>
      <fieldset>
        <legend>{copy.aboutYou}</legend>
        <div className="details-grid">
          <label className="field">
            <span>{copy.displayName} <span className="required-mark" aria-hidden="true">*</span></span>
            <input name="displayName" autoComplete="name" placeholder={copy.displayNamePlaceholder} required />
          </label>
          <label className="field">
            <span>{copy.relationship} <span className="required-mark" aria-hidden="true">*</span></span>
            <input name="relationship" placeholder={copy.relationshipPlaceholder} required />
          </label>
          <label className="field">
            <span>{copy.role} <small>{copy.optional}</small></span>
            <input name="title" autoComplete="organization-title" placeholder={copy.rolePlaceholder} />
          </label>
          <label className="field">
            <span>{copy.organization} <small>{copy.optional}</small></span>
            <input name="organization" autoComplete="organization" placeholder={copy.organizationPlaceholder} />
          </label>
        </div>
      </fieldset>

      <label className="field writing-field">
        <span className="writing-label">
          {copy.recommendation} <span className="required-mark" aria-hidden="true">*</span>
        </span>
        <textarea name="recommendation" rows={6} placeholder={copy.recommendationPlaceholder} required />
      </label>

      <label className="consent">
        <input type="checkbox" name="permissionToPublish" required />
        <span>
          {copy.permission}
          <span className="required-mark" aria-hidden="true"> *</span>
        </span>
      </label>

      <div className="form-actions">
        <button type="submit" aria-describedby="preview-note" disabled>
          {copy.submit} <span aria-hidden="true">→</span>
        </button>
        <p id="preview-note">{copy.preview}</p>
      </div>
    </form>
  )
}
