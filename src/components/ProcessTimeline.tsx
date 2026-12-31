import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { processStages, processMeta } from '../data/content'

const drawings: Record<string, ReactNode> = {
  consultation: (
    <>
      <path d="M70 80h260v140H210l-70 70v-70H70z" />
      <path d="M110 130h200M110 160h140" />
      <circle cx="330" cy="210" r="46" />
      <path d="m350 190 22 22 44-50" />
    </>
  ),
  discussion: (
    <>
      <circle cx="160" cy="190" r="70" />
      <circle cx="330" cy="150" r="54" />
      <path d="m190 190 90-40M250 150l60 60" />
      <path d="M90 280h340" />
      <path d="M140 260l-20 20 20 20M380 260l20 20-20 20" />
    </>
  ),
  selection: (
    <>
      <rect x="80" y="90" width="180" height="140" />
      <rect x="290" y="140" width="190" height="150" />
      <path d="M290 140 385 80l190 140M385 80v150" />
      <path d="M120 160h110M120 190h80" />
      <circle cx="430" cy="230" r="34" />
      <path d="m445 215 18 18 34-40" />
    </>
  ),
  estimate: (
    <>
      <rect x="110" y="100" width="240" height="180" rx="4" />
      <path d="M140 150h180M140 185h120M140 220h150" />
      <path d="m390 160 60-60 70 70-60 60z" />
      <path d="M420 170l50 50M455 185l45 45" />
      <path d="M110 310h240" />
    </>
  ),
  preparation: (
    <>
      <rect x="120" y="80" width="220" height="180" />
      <path d="M120 170h220M230 80v180" />
      <path d="m250 110 40 40 80-90" />
      <circle cx="380" cy="250" r="46" />
      <path d="m400 230 30 30 50-60" />
      <path d="M120 300h260" />
    </>
  ),
  delivery: (
    <>
      <path d="M70 220h180v110H70zM250 250h90l70 70h70" />
      <circle cx="140" cy="330" r="28" />
      <circle cx="350" cy="330" r="28" />
      <path d="M70 190h120M220 190h60" />
      <path d="M340 120v40M470 140v40" />
      <path d="M60 380h380" />
    </>
  ),
  construction: (
    <>
      <path d="M120 320V180l220-120 220 120v140" />
      <path d="M120 320h440M240 320v-120M400 320v-120" />
      <path d="M380 60v-40M360 80h40" />
      <path d="M60 380h520" />
      <path d="m260 250 40 40 80-90" />
    </>
  ),
  result: (
    <>
      <path d="M140 320V200l180-110 180 110v120" />
      <path d="M140 320h360M260 320v-120" />
      <rect x="330" y="230" width="70" height="90" />
      <circle cx="470" cy="220" r="60" />
      <path d="m490 200 24 24 48-54" />
      <path d="M100 380h440" />
    </>
  ),
}

export function ProcessIllustration({ stageId, stageNum }: { stageId: string; stageNum: string }) {
  return (
    <svg viewBox="0 0 520 420" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs>
        <pattern id="process-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(243,245,239,0.07)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="520" height="420" fill="url(#process-grid)" />
      <g
        fill="none"
        stroke="rgba(243,245,239,0.5)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {drawings[stageId] ?? drawings.consultation}
      </g>
      <path
        d="M120 340h280"
        stroke="rgba(183,227,74,0.6)"
        strokeWidth="2"
        fill="none"
      />
      <path d="M120 340v-24M400 340v-24" stroke="rgba(183,227,74,0.6)" strokeWidth="2" />
      <circle cx="440" cy="120" r="48" fill="rgba(183,227,74,0.08)" stroke="rgba(183,227,74,0.5)" />
      <text x="440" y="128" textAnchor="middle" fill="rgba(183,227,74,0.9)" fontSize="22">
        {stageNum}
      </text>
    </svg>
  )
}

interface ProcessTimelineProps {
  activeId?: string
}

export function ProcessTimeline({ activeId }: ProcessTimelineProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const initialFromHash = location.hash.replace('#', '')
  const initial = processStages.find((item) => item.id === initialFromHash)?.id
  const [active, setActive] = useState<string>(initial ?? activeId ?? processStages[0].id)
  const index = processStages.findIndex((item) => item.id === active)

  useEffect(() => {
    const fromHash = location.hash.replace('#', '')
    const match = processStages.find((item) => item.id === fromHash)
    if (match) setActive(match.id)
  }, [location.hash])

  const setStage = (id: string) => {
    setActive(id)
    navigate(`/process#${id}`, { replace: true })
  }

  return (
    <div className="process-layout">
      <div className="process-rail" aria-label="Этапы строительства">
        {processStages.map((item) => (
          <button
            key={item.id}
            type="button"
            className="process-rail__btn"
            aria-current={active === item.id ? 'step' : undefined}
            onClick={() => setStage(item.id)}
          >
            <div className="process-rail__num">{item.num}</div>
            <span className="process-rail__label">{item.title}</span>
            <span className="process-rail__mark" aria-hidden="true" />
          </button>
        ))}
      </div>

      <section id={active}>
        <div className="process-stage">
          <div className="process-stage__head">
            <div className="process-stage__num">{processStages[index].num}</div>
            <h2>{processStages[index].title}</h2>
          </div>
          <div className="process-stage__grid">
            <div className="process-stage__body">
              <p>{processStages[index].description}</p>
              <h3 style={{ marginTop: 20 }}>Что включает этап</h3>
              <ul className="checklist">
                {processStages[index].details.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <div className="art-frame art-frame--wide">
              <div className="art-frame__grid" />
              <div className="art-frame__corner art-frame__corner--tl" />
              <div className="art-frame__corner art-frame__corner--br" />
              <ProcessIllustration stageId={active} stageNum={processStages[index].num} />
            </div>
          </div>
          <div className="note" style={{ marginTop: 24 }}>
            {processStages[index].note}
          </div>
          <div className="process-details">
            {processMeta[active].map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </div>
          <div className="process-progress">
            <span>
              Этап {index + 1} из {processStages.length}
            </span>
            <div className="process-progress__track">
              <div
                className="process-progress__fill"
                style={{ width: `${((index + 1) / processStages.length) * 100}%` }}
              />
            </div>
          </div>
          <div className="process-actions">
            {index > 0 ? (
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setStage(processStages[index - 1].id)}
              >
                Предыдущий этап
              </button>
            ) : null}
            {index < processStages.length - 1 ? (
              <button
                type="button"
                className="btn btn--lime"
                onClick={() => setStage(processStages[index + 1].id)}
              >
                Следующий этап
                <svg className="btn__arrow" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13 6l6 6-6 6M13 6v12" />
                </svg>
              </button>
            ) : null}
            <Link
              className={`btn ${index < processStages.length - 1 ? 'btn--ghost' : 'btn--lime'}`}
              to="/contacts"
            >
              Обсудить строительство{' '}
              <svg className="btn__arrow" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13 6l6 6-6 6M13 6v12" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
