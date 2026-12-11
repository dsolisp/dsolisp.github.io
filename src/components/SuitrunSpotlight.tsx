import { suitrunSpotlight as s } from '../config.ts'
import { useLocale } from '../i18n/LocaleContext.tsx'

export default function SuitrunSpotlight() {
  const { t } = useLocale()
  const copy = t.suitrun

  return (
    <section className="section" id="suitrun">
      <div className="container">
        <p className="spotlight-kicker">
          <span className="pill pill-pass">{copy.openSource}</span>
        </p>
        <h2>{copy.title}</h2>
        <p className="section-intro">{copy.intro}</p>
        <p className="spotlight-summary">{copy.summary}</p>

        <ul className="suitrun-highlights" aria-label={copy.title}>
          {copy.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ul className="tag-list" aria-label={copy.stackAria}>
          {s.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <p className="spotlight-links">
          <a className="btn btn-primary" href={s.repoUrl} target="_blank" rel="noreferrer">
            {copy.repoCta}
          </a>
          <a className="btn" href={s.codespacesUrl} target="_blank" rel="noreferrer">
            {copy.codespacesCta}
          </a>
        </p>
      </div>
    </section>
  )
}
