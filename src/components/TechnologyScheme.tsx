import { technologySteps } from '../data/content'

export function TechnologyScheme() {
  return (
    <div className="tech-scheme" role="group" aria-label="Визуальная схема последовательности строительства">
      <div className="tech-scheme__head">
        <span className="tech-scheme__title">Последовательность строительства</span>
        <span className="tech-scheme__badge">6 этапов</span>
      </div>
      <ol className="tech-scheme__track">
        {technologySteps.map((step, index) => (
          <li key={step.id} className="tech-scheme__step">
            <span className="tech-scheme__num">{step.num}</span>
            <span className="tech-scheme__marker" aria-hidden="true" />
            <span className="tech-scheme__label">{step.title}</span>
            {index < technologySteps.length - 1 ? (
              <span className="tech-scheme__arrow" aria-hidden="true">
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <p className="tech-scheme__note">
        Схема показывает общую логику работ. Конкретный состав, последовательность и технические
        решения определяются проектной документацией.
      </p>
    </div>
  )
}
