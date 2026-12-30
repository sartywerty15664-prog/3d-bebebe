import { Link, useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import { Layout, Breadcrumbs } from '../components/Layout'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageHero, SectionHead } from '../components/PageHero'
import { ProjectArt } from '../components/ProjectArt'
import { projects } from '../data/content'
import { Icon } from '../components/Icon'

export function Projects() {
  usePageMeta({ title: 'Проекты', description: 'Демонстрационный каталог проектов домов из арболитовых панелей.' })
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [category, setCategory] = useState(searchParams.get('category') ?? '')

  const categories = [...new Set(projects.map((project) => project.category))]

  const filtered = projects.filter((project) => {
    const matchQuery = !query || project.title.toLowerCase().includes(query.toLowerCase()) || project.short.toLowerCase().includes(query.toLowerCase())
    const matchCategory = !category || project.category === category
    return matchQuery && matchCategory
  })

  return (
    <Layout>
      <PageHero
        eyebrow="Каталог"
        title="Демонстрационные проекты домов"
        lead={
          'Каталог показывает структуру раздела с примерами проектов. Все проекты, размеры и ' +
          'характеристики — демонстрационный контент; фактические проекты уточняются у компании.'
        }
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'Проекты' },
        ]}
        meta={['Проекты домов', 'Арболит', 'Демо-каталог']}
        actions={[
          <Link key="consult" className="btn btn--lime" to="/contacts">
            Запросить детали
            <Icon name="arrow" size={16} />
          </Link>,
        ]}
        footnote={<span className="demo-pill">Демо-контент</span>}
      />

      <section className="section">
        <div className="projects-toolbar">
          <div className="search-field">
            <Icon name="search" size={16} />
            <input
              className="input"
              placeholder="Поиск по проектам…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
              }}
            />
          </div>
          <div className="projects-filters">
            <button type="button" className="filter-chip" aria-pressed={!category} onClick={() => setCategory('')}>
              Все проекты
            </button>
            {categories.map((cat) => (
              <button key={cat} type="button" className="filter-chip" aria-pressed={category === cat} onClick={() => setCategory(cat)}>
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
              Попробуйте изменить запрос или категорию.
            </p>
            <Link className="btn btn--ghost" to="/projects" style={{ marginTop: 16 }}>
              Сбросить фильтры
            </Link>
          </div>
        ) : (
          <div className="projects-grid">
            {filtered.map((project) => (
              <article key={project.slug} className="card project-card reveal">
                <Link to={`/projects/${project.slug}`} className="project-card__link">
                  <div className="card__art">
                    <ProjectArt variant={project.artVariant} label={project.title} />
                    <span className="card__art-badge demo-pill" style={{ top: 12, left: 12 }}>Демо-проект</span>
                    <div className="card__art-caption">
                      <span>{project.category}</span>
                      <span>Без цены</span>
                    </div>
                  </div>
                  <div className="card__body">
                    <h3 className="card__title">{project.title}</h3>
                    <p className="card__text">{project.short}</p>
                    <div className="card__foot">
                      <span className="tiny muted">Площадь: уточняется</span>
                      <span className="text-link">Открыть демо-карточку <Icon name="arrow" size={14} /></span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="section">
        <SectionHead eyebrow="Структура раздела" title="Что показывает каталог" />
        <ul className="checklist">
          <li>Галерея демо-проектов с карточками и фильтрацией.</li>
          <li>Отдельные страницы проектов с галереей и описанием.</li>
          <li>Техническая информация помечена как уточняемая.</li>
          <li>Кнопка запроса деталей ведёт в раздел контактов.</li>
        </ul>
        <p className="tiny muted" style={{ marginTop: 16 }}>
          Размеров, цен и реальных проектов компании на этом сайте нет.
        </p>
      </section>
    </Layout>
  )
}