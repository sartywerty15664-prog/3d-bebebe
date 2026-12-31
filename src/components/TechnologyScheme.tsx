import { technologySteps } from '../data/content'

function Draw({ id }: { id: string }) {
  const paths: Record<string, React.ReactNode> = {
    project: (
      <>
        <rect x="120" y="150" width="280" height="120" />
        <path d="M160 200h180M160 240h120" />
        <path d="m400 210 40-30 40 30M440 180v40" />
      </>
    ),
    base: (
      <>
        <path d="M100 300h320M140 300v-140M300 300v-140M140 160h160" />
        <path d="M140 160l120-70 120 70M140 160v140M400 160v140" />
        <path d="M120 100h200M320 100h80" />
        <path d="m440 190 30 30 50-60" />
      </>
    ),
    delivery: (
      <>
        <path d="M80 240h180v120H80zM260 280h80l70 60h70" />
        <circle cx="150" cy="360" r="28" />
        <circle cx="380" cy="360" r="28" />
        <path d="M80 210h120M210 210h60" />
        <path d="M440 140v60M520 160v40" />
      </>
    ),
    walls: (
      <>
        <path d="M110 330V180l200-110 200 110v150" />
        <path d="M110 330h400M310 330v-150" />
        <path d="M110 240h400M110 285h400" opacity="0.6" />
        <path d="M360 170v-70M340 100h40" />
        <path d="m260 260 40 40 80-90" />
      </>
    ),
    structure: (
      <>
        <path d="M120 330V190l190-110 190 110v140" />
        <path d="M120 330h380M310 330v-140" />
        <path d="M190 280v-90M310 280v-90M430 280v-90" opacity="0.6" />
        <path d="M150 240h80M330 240h80" opacity="0.6" />
        <path d="m260 210 40 40 80-90" />
      </>
    ),
    finish: (
      <>
        <path d="M150 330V210l180-110 180 110v120" />
        <path d="M150 330h360M310 330v-120" />
        <rect x="340" y="250" width="70" height="80" />
        <circle cx="490" cy="210" r="52" />
        <path d="m510 190 22 22 44-52" />
        <path d="M110 380h460" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 560 400" aria-hidden="true" focusable="false">
      {paths[id] ?? paths.project}
    </svg>
  )
}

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
            <span className="tech-scheme__art" aria-hidden="true">
              <Draw id={step.id} />
            </span>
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
