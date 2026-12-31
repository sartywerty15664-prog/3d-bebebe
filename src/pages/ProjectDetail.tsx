import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ProjectArt } from '../components/ProjectArt'
import { Reveal } from '../components/Reveal'
import { projects } from '../data/content'
import { Icon } from '../components/Icon'

export function ProjectDetail() {
  const { slug } = useParams()
  const [lightbox, setLightbox] = useState(false)
  const [activeImage, setActiveImage] = useState(0)

  const project = projects.find((item) => item.slug === slug)

  usePageMeta({
    title: project ? project.title : 'Проект не найден',
    description: project
      ? `${project.title}: ${project.short} Этажность: ${project.floors}. Материал стен — арболитовые панели.`
      : 'Запрошенный проект не найден в каталоге.',
    noindex: !project,
  })

  useEffect(() => {
    setLightbox(false)
    setActiveImage(0)
  }, [slug])

  useEffect(() => {
    if (!lightbox) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(false)
      if (event.key === 'ArrowRight') setActiveImage((prev) => (prev === gallery.length - 1 ? 0 : prev + 1))
      if (event.key === 'ArrowLeft') setActiveImage((prev) => (prev === 0 ? gallery.length - 1 : prev - 1))
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [lightbox, activeImage])

  if (!project) {
    return (
      <Layout>
        <PageHero
          eyebrow="Проект не найден"
          title="Такого проекта нет в каталоге"
          lead="Ссылка указывает на отсутствующий проект. Возможно, адрес изменился или проект был перемещён в каталоге."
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
              Обсудить строительство
              <Icon name="arrow" size={16} />
            </Link>,
          ]}
        >
          <div className="meta-list" style={{ marginTop: 24 }}>
            <div>
              <dt>Запрашиваемый адрес</dt>
              <dd>{slug ?? '—'}</dd>
            </div>
            <div>
              <dt>Статус</dt>
              <dd>Проект не найден в каталоге</dd>
            </div>
          </div>
        </PageHero>
      </Layout>
    )
  }

  const gallery = project.galleryVariant.map((variant, index) => ({
    variant,
    label: `${project.title} — архитектурная иллюстрация ${index + 1}`,
  }))

  return (
    <Layout>
      <PageHero
        eyebrow="Проект дома"
        title={project.title}
        lead={project.short}
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'Проекты', href: '/projects' },
          { label: project.title },
        ]}
        meta={[project.category, project.floors, 'Арболитовые панели']}
        actions={[
          <Link
            key="consult"
            className="btn btn--lime"
            to={`/contacts?project=${encodeURIComponent(project.slug)}`}
          >
            Обсудить проект
            <Icon name="arrow" size={16} />
          </Link>,
          <Link key="back" className="btn btn--ghost" to="/projects">
            Назад в каталог <Icon name="arrow" size={16} />
          </Link>,
        ]}
      >
        <div className="reveal">
          <div className="meta-list" style={{ marginTop: 20 }}>
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </div>
        </div>
      </PageHero>

      <section className="section">
        <div className="project-detail">
          <div className="project-gallery">
            <button
              type="button"
              className="project-gallery__main"
              aria-label={`${gallery[activeImage].label}. Открыть галерею`}
              onClick={() => setLightbox(true)}
            >
              <ProjectArt variant={gallery[activeImage].variant} label={gallery[activeImage].label} />
            </button>
            <div className="gallery-thumbs">
              {gallery.map((image, index) => (
                <button
                  key={`${image.variant}-${index}`}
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
            <h2 style={{ marginBottom: 16 }}>Описание проекта</h2>
            <p className="lead muted" style={{ marginBottom: 26 }}>
              {project.description}
            </p>
            <p className="eyebrow">Особенности архитектуры</p>
            <div className="checklist" style={{ marginTop: 18 }}>
              {project.architecture.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </div>
            <div className="note" style={{ marginTop: 24 }}>
              Конкретные размеры, конструктивные узлы и состав комплектации определяются проектной
              документацией. Стоимость рассчитывается индивидуально.
            </div>
            <div style={{ marginTop: 26, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link
                className="btn btn--lime"
                to={`/contacts?project=${encodeURIComponent(project.slug)}`}
              >
                Обсудить этот проект <Icon name="arrow" size={16} />
              </Link>
              <Link className="btn btn--ghost" to="/kits">
                Состав комплектации
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Реализация"
          title="Что определяется проектом"
          aside={
            <p className="lead">
              Архитектурная идея раскрывается через проектные решения, комплектацию и
              последовательность работ. Для каждого проекта эти блоки связаны с конкретным решением.
            </p>
          }
        />
        <div className="grid grid--4">
          {[
            {
              kicker: '01 / Конструкция',
              title: 'Конструктивные решения',
              text: 'Схема стеновых элементов, соединения и узлы определяются проектной документацией.',
            },
            {
              kicker: '02 / Комплектация',
              title: 'Состав комплектации',
              text: 'Панели, дополнительные элементы и крепёж подбираются под выбранный проект.',
            },
            {
              kicker: '03 / Организация',
              title: 'Доставка и разгрузка',
              text: 'Порядок поставки и разгрузки согласуется с учётом адреса и условий площадки.',
            },
            {
              kicker: '04 / Стоимость',
              title: 'Индивидуальный расчёт',
              text: 'Стоимость зависит от проекта, комплектации и объёма работ и рассчитывается отдельно.',
            },
          ].map((item, index) => (
            <Reveal as="article" key={item.title} className="card" delay={index * 60}>
              <p className="card__kicker">{item.kicker}</p>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__text">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Каталог" title="Другие проекты" />
        <div className="projects-grid">
          {projects
            .filter((item) => item.slug !== slug)
            .slice(0, 3)
            .map((item, index) => (
              <Reveal as="article" key={item.slug} className="card project-card" delay={index * 60}>
                <Link to={`/projects/${item.slug}`} className="project-card__link">
                  <div className="card__art">
                    <ProjectArt variant={item.artVariant} label={item.title} />
                    <span className="pill card__art-badge">{item.floors}</span>
                    <div className="card__art-caption">
                      <span>{item.category}</span>
                      <span>Арболитовые панели</span>
                    </div>
                  </div>
                  <div className="card__body">
                    <h3 className="card__title">{item.title}</h3>
                    <p className="card__text">{item.short}</p>
                    <div className="card__foot">
                      <span className="tiny muted">{item.floors}</span>
                      <span className="text-link">
                        Подробнее <Icon name="arrow" size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
        </div>
      </section>

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Галерея проекта"
          onClick={() => setLightbox(false)}
        >
          <div className="lightbox__inner" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setLightbox(false)}
              aria-label="Закрыть галерею"
              autoFocus
            >
              <Icon name="close" size={20} />
            </button>
            <figure className="lightbox__figure">
              <ProjectArt variant={gallery[activeImage].variant} label={gallery[activeImage].label} />
            </figure>
            <div className="lightbox__caption">
              <span>{gallery[activeImage].label}</span>
              <span>
                {activeImage + 1} из {gallery.length}
              </span>
            </div>
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox__nav lightbox__nav--prev"
                  onClick={() => setActiveImage((prev) => (prev === 0 ? gallery.length - 1 : prev - 1))}
                  aria-label="Предыдущее изображение"
                >
                  <Icon name="arrow" size={24} style={{ transform: 'rotate(180deg)' }} />
                </button>
                <button
                  type="button"
                  className="lightbox__nav lightbox__nav--next"
                  onClick={() => setActiveImage((prev) => (prev === gallery.length - 1 ? 0 : prev + 1))}
                  aria-label="Следующее изображение"
                >
                  <Icon name="arrow" size={24} />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </Layout>
  )
}
