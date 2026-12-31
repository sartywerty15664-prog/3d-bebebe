import { Link, useSearchParams } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { Layout } from '../components/Layout'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageHero, SectionHead } from '../components/PageHero'
import { ProjectArt } from '../components/ProjectArt'
import { projects } from '../data/content'
import { Icon } from '../components/Icon'

export function Projects() {
  usePageMeta({
    title: 'Проекты домов',
    description:
      'Каталог архитектурных решений домов из арболитовых панелей: одноэтажные и двухэтажные дома, дома с пристройкой и гаражом. Описание, особенности архитектуры и этажность.',
  })
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [category, setCategory] = useState(searchParams.get('category') ?? '')

  const categories = useMemo(
    () => Array.from(new Set(projects.map((project) => project.category))),
    [],
  )

  const normalizedQuery = query.trim().toLowerCase()

  const filtered = projects.filter((project) => {
    const haystack = [
      project.title,
      project.short,
      project.description,
      project.category,
      project.floors,
      ...project.architecture,
    ]
      .join(' ')
      .toLowerCase()
    const matchQuery = !normalizedQuery || haystack.includes(normalizedQuery)
    const matchCategory = !category || project.category === category
    return matchQuery && matchCategory
  })

  const resetFilters = () => {
    setQuery('')
    setCategory('')
  }

  return (
    <Layout>
      <PageHero
        eyebrow="Каталог"
        title="Проекты домов"
        lead="Подберите архитектурное решение, которое соответствует вашим представлениям о будущем доме. В каталоге представлены различные варианты домов с разной этажностью и организацией пространства."
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'Проекты' },
        ]}
        meta={['6 архитектурных решений', 'Разная этажность', 'Арболитовые панели']}
        actions={[
          <Link key="consult" className="btn btn--lime" to="/contacts">
            Обсудить проект
            <Icon name="arrow" size={16} />
          </Link>,
          <Link key="technology" className="btn btn--ghost" to="/technology">
            Узнать о технологии
          </Link>,
        ]}
      />

      <section className="section">
        <SectionHead
          eyebrow="Каталог"
          title="Архитектурные решения"
          aside={
            <p className="lead">
              В каждом проекте указаны этажность, краткое описание и особенности архитектуры.
              Откройте карточку, чтобы познакомиться с решением подробнее.
            </p>
          }
        />
        <div className="projects-toolbar">
          <div className="search-field">
            <Icon name="search" size={16} />
            <input
              className="input"
              placeholder="Поиск по проектам…"
              aria-label="Поиск по проектам"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
              }}
            />
          </div>
          <div className="projects-filters">
            <button
              type="button"
              className="filter-chip"
              aria-pressed={!category}
              onClick={() => setCategory('')}
            >
              Все проекты
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className="filter-chip"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="projects-count">
            Найдено проектов: <strong>{filtered.length}</strong>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="projects-empty">
            <strong>Проекты не найдены</strong>
            <p className="muted" style={{ marginTop: 10 }}>
              Попробуйте изменить запрос или выбрать другую категорию.
            </p>
            <button type="button" className="btn btn--ghost" style={{ marginTop: 16 }} onClick={resetFilters}>
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="projects-grid">
            {filtered.map((project, index) => (
              <article
                key={project.slug}
                className="card project-card reveal"
                style={{ '--reveal-delay': `${60 + index * 50}ms` } as React.CSSProperties}
              >
                <Link to={`/projects/${project.slug}`} className="project-card__link">
                  <div className="card__art">
                    <ProjectArt variant={project.artVariant} label={project.title} />
                    <span className="pill card__art-badge" style={{ top: 12, right: 12, left: 'auto' }}>
                      {project.floors}
                    </span>
                    <div className="card__art-caption">
                      <span>{project.category}</span>
                      <span>Арболитовые панели</span>
                    </div>
                  </div>
                  <div className="card__body">
                    <h3 className="card__title">{project.title}</h3>
                    <p className="card__text">{project.short}</p>
                    <div className="card__foot">
                      <span className="tiny muted">{project.category}</span>
                      <span className="text-link">
                        Подробнее <Icon name="arrow" size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Как выбрать"
          title="Что учесть при выборе проекта"
          aside={
            <p className="lead">
              Проект должен соответствовать не только пожеланиям, но и условиям участка, доступной
              комплектации и планируемому образу жизни.
            </p>
          }
        />
        <div className="grid grid--3">
          {[
            {
              kicker: '01 / Этажность',
              title: 'Определите этажность',
              text: 'Одноэтажные решения дают компактную планировку без лестниц, двухэтажные позволяют разделить общие и приватные зоны по уровням.',
            },
            {
              kicker: '02 / Планировка',
              title: 'Продумайте пространство',
              text: 'Обратите внимание на состав помещений, расположение общей зоны, приватных комнат и входа. Пожелания к планировке обсуждаются с проектировщиком.',
            },
            {
              kicker: '03 / Участок',
              title: 'Оцените условия участка',
              text: 'Доступ к площадке, возможность разгрузки и организация пространства вокруг дома влияют на выбор решения и комплектации.',
            },
          ].map((item, index) => (
            <article
              key={item.title}
              className="card reveal"
              style={{ '--reveal-delay': `${80 + index * 70}ms` } as React.CSSProperties}
            >
              <p className="card__kicker">{item.kicker}</p>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__text">{item.text}</p>
            </article>
          ))}
        </div>
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <Link className="btn btn--lime" to="/contacts">
            Обсудить выбор проекта <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>
    </Layout>
  )
}
