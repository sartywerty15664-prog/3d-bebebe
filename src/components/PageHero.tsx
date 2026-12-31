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
        <div className="page-hero__inner">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="page-hero__title">{title}</h1>
            <p className="lead page-hero__lead">{lead}</p>
            {meta ? (
              <div className="page-hero__meta">
                {meta.map((item) => (
                  <span className="page-hero__meta-item" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            ) : null}
            {actions ? <div className="hero-actions">{actions}</div> : null}
            {footnote ? <div className="hero-footnote">{footnote}</div> : null}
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
