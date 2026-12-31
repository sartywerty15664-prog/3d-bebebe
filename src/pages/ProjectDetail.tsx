import { Link, useParams, useSearchParams } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { useState } from 'react'
import { Layout, Breadcrumbs } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ProjectArt } from '../components/ProjectArt'
import { projects } from '../data/content'
import { Icon } from '../components/Icon'

export function ProjectDetail() {
  const { slug } = useParams()
  const [searchParams] = useSearchParams()
  const [lightbox, setLightbox] = useState(false)
  const [activeImage, setActiveImage] = useState(0)

  const project = projects.find((item) => item.slug === slug)
  usePageMeta({
    title: project ? project.title : 'Проект не найден',
    description: project ? project.short : 'Демонстрационный проект не найден.',
    noindex: !project,
  })
  if (!project) {
    return (
      <Layout>
        <PageHero
          eyebrow="Проект не найден"
          title="Такого демо-проекта нет"
          lead="Ссылка указывает на отсутствующий проект. Возможно, адрес изменился, а набор проектов пока не расширен."
          breadcrumbs={[
            { label: 'Главная', href: '/' },
            { label: 'Проекты', href: '/projects' },
            { label: 'Проект не найден' },
          ]}
          meta={[]}
          actions={[
            <Link key="catalog" className="btn btn--lime" to="/projects">
              К каталогу проектов
              <Icon name="arrow" size={16} />
            </Link>,
            <Link key="contacts" className="btn btn--ghost" to="/contacts">
              Обсудить свой объект
              <Icon name="arrow" size={16} />
            </Link>,
          ]}
          footnote={<span className="demo-pill">Демо-контент</span>}
        >
          <div className="meta-list" style={{ marginTop: 24 }}>
            <div>
              <dt>Запрашиваемый адрес</dt>
              <dd>{project ? '—' : (slug ?? '—')}</dd>
            </div>
            <div>
              <dt>Статус</dt>
              <dd>Проект не найден в демонстрационном каталоге</dd>
            </div>
          </div>
        </PageHero>
      </Layout>
    )
  }

  const gallery = project.galleryVariant.map((variant, index) => ({
    variant,
    label: `Демо-схема проекта · ${index + 1}`,
  }))

  return (
    <Layout>
      <PageHero
        eyebrow="Демо-проект"
        title={project.title}
        lead={project.short}
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'Проекты', href: '/projects' },
          { label: project.title },
        ]}
        meta={[
          'Категория: ' + project.category,
          'Материал: арболитовые панели (пример)',
          'Площадь: уточняется',
        ]}
        actions={[
          <Link key="consult" className="btn btn--lime" to={`/contacts?project=${encodeURIComponent(project.slug)}`}>
            Запросить детали
            <Icon name="arrow" size={16} />
          </Link>,
          <Link key="back" className="btn btn--ghost" to="/projects">
            Назад в каталог <Icon name="arrow" size={16} />
          </Link>,
        ]}
        footnote={<span className="demo-pill">Демо-проект</span>}
      >
        <div className="reveal">
          <div className="meta-list" style={{ marginTop: 20 }}>
            {project.facts.map((fact, index) => (
              <div key={index}>
                <dt>{fact.split(':')[0]}</dt>
                <dd>{fact.split(':').slice(1).join(':').trim()}</dd>
              </div>
            ))}
          </div>
        </div>
      </PageHero>

      <section className="section">
        <div className="project-detail">
          <div className="project-gallery">
            <div className="project-gallery__main" role="img" aria-label={gallery[activeImage].label} tabIndex={0} onKeyDown={(event) => { if (event.key === 'Enter') setLightbox(true) }} onClick={() => setLightbox(true)}>
              <ProjectArt variant={gallery[activeImage].variant} label={gallery[activeImage].label} />
            </div>
            <div className="gallery-thumbs">
              {gallery.map((image, index) => (
                <button
                  key={image.variant}
                  type="button"
                  className="gallery-thumb"
                  aria-pressed={activeImage === index}
                  aria-label={image.label}
                  onClick={() => setActiveImage(index)}
                >
                  <ProjectArt variant={image.variant} label={image.label} />
                </button>
              ))}
            </div>
          </div>
          <div>
            <h2 style={{ marginBottom: 10 }}>О демо-проекте</h2>
            <p className="lead muted" style={{ marginBottom: 22 }}>
              {project.description}
            </p>
            <SectionHead eyebrow="Что уточнять" title="Пояснения по проекту" />
            <div className="checklist">
              {project.clarifies.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </div>
            <p className="tiny muted" style={{ marginTop: 14 }}>
              Размеры, площадь, стоимость и технические характеристики уточняются по проекту и не
              приводятся на этом сайте.
            </p>
            <div style={{ marginTop: 26, textAlign: 'center' }}>
              <Link className="btn btn--lime" to={`/contacts?project=${encodeURIComponent(project.slug)}`}>
                Запросить детали по этому демо-проекту <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Похожие" title="Другие демо-проекты" />
        <div className="projects-grid">
          {projects.filter((item) => item.slug !== slug).slice(0, 3).map((item) => (
            <article key={item.slug} className="card project-card reveal">
              <Link to={`/projects/${item.slug}`} className="project-card__link">
                <div className="card__art">
                  <ProjectArt variant={item.artVariant} label={item.title} />
                  <span className="card__art-badge demo-pill" style={{ top: 12, left: 12 }}>Демо-проект</span>
                </div>
                <div className="card__body">
                  <h3 className="card__title">{item.title}</h3>
                  <p className="card__text">{item.short}</p>
                  <div className="card__foot">
                    <span className="tiny muted">Площадь: уточняется</span>
                    <span className="text-link">Открыть демо-карточку <Icon name="arrow" size={14} /></span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Галерея проекта" onClick={() => setLightbox(false)} onKeyDown={(event) => { if (event.key === 'Escape') setLightbox(false) }}>
          <div className="lightbox__inner" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="lightbox__close" onClick={() => setLightbox(false)} onKeyDown={(event) => { if (event.key === 'Escape') setLightbox(false) }} aria-label="Закрыть галерею">
              <Icon name="close" size={20} />
            </button>
            <figure className="lightbox__figure">
              <ProjectArt variant={gallery[activeImage].variant} label={gallery[activeImage].label} />
            </figure>
            <div className="lightbox__caption">
              <span>{gallery[activeImage].label}</span>
              <span>{activeImage + 1} из {gallery.length}</span>
            </div>
            {gallery.length > 1 && (
              <>
                <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={(event) => { event.stopPropagation(); setActiveImage((prev) => (prev === 0 ? gallery.length - 1 : prev - 1)) }} aria-label="Предыдущее изображение">
                  <Icon name="arrow" size={24} style={{ transform: 'rotate(180deg)' }} />
                </button>
                <button type="button" className="lightbox__nav lightbox__nav--next" onClick={(event) => { event.stopPropagation(); setActiveImage((prev) => (prev === gallery.length - 1 ? 0 : prev + 1)) }} aria-label="Следующее изображение">
                  <Icon name="arrow" size={24} />
                </button>
              </>
            )}
            <p className="lightbox__hint">Esc — закрыть · стрелки — навигация</p>
          </div>
        </div>
      )}
    </Layout>
  )
}