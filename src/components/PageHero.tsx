import type { ReactNode } from 'react'
import { Breadcrumbs } from './Layout'

interface PageHeroProps {
  eyebrow: string
  title: ReactNode
  lead: string
  breadcrumbs: Array<{ label: string; href?: string }>
  meta?: string[]
  actions?: ReactNode
  footnote?: ReactNode
  children?: ReactNode
}

export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumbs,
  meta,
  actions,
  footnote,
  children,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
        <div className="page-hero__inner" style={{ marginTop: 24 }}>
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="page-hero__title" style={{ marginTop: 18 }}>
              {title}
            </h1>
            <p className="lead page-hero__lead" style={{ marginTop: 22 }}>
              {lead}
            </p>
            {meta ? (
              <div className="page-hero__meta" style={{ marginTop: 24 }}>
                {meta.map((item) => (
                  <span className="page-hero__meta-item" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            ) : null}
            {actions ? <div className="hero-actions" style={{ marginTop: 30 }}>{actions}</div> : null}
            {footnote ? <div className="hero-footnote" style={{ marginTop: 24 }}>{footnote}</div> : null}
          </div>
          {children}
        </div>
      </div>
    </section>
  )
}

interface SectionHeadProps {
  eyebrow?: string
  title: ReactNode
  aside?: ReactNode
  className?: string
}

export function SectionHead({ eyebrow, title, aside, className = '' }: SectionHeadProps) {
  return (
    <div className={`section-head ${className}`.trim()}>
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 className="section-head__title">{title}</h2>
      </div>
      {aside ? <div className="section-head__aside">{aside}</div> : null}
    </div>
  )
}