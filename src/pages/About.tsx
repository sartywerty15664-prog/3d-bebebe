import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ProjectArt } from '../components/ProjectArt'
import { Icon } from '../components/Icon'
import { aboutBlocks, processStages } from '../data/content'

export function About() {
  usePageMeta({
    title: 'О компании',
    description:
      'Арбалит ДВ — строительство домов из арболитовых панелей: архитектурные решения, материалы и технологии, комплектация и этапы строительства.',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="О компании"
        title="Строительство с продуманным подходом"
        lead="Архитектурные решения, технология строительства и комплектация — направления, которые помогают пройти путь от идеи до будущего дома."
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'О компании' },
        ]}
        meta={['Арболитовые панели', 'Проекты домов', 'Комплектация', 'Этапы строительства']}
        actions={[
          <Link key="consult" className="btn btn--lime" to="/contacts">
            Обсудить строительство
            <Icon name="arrow" size={16} />
          </Link>,
          <Link key="projects" className="btn btn--ghost" to="/projects">
            Смотреть проекты
          </Link>,
        ]}
      />

      <section className="section">
        <SectionHead eyebrow="О компании" title="Наш подход" />
        <div className="grid grid--split">
          <div>
            <p className="lead" style={{ marginBottom: 18 }}>
              Арбалит ДВ — проект, посвящённый строительству домов из арболитовых панелей. Основное
              направление — представление архитектурных решений, знакомство с технологией
              строительства и подбор комплектации для будущего дома.
            </p>
            <p className="lead" style={{ marginBottom: 22 }}>
              Мы уделяем внимание каждому этапу: от выбора проекта до организации строительных
              работ. На сайте собрана информация, которая помогает познакомиться с особенностями
              строительства и возможными вариантами реализации проекта.
            </p>
            <ul className="checklist">
              <li>Архитектурные решения с разной этажностью и планировкой.</li>
              <li>Знакомство с технологией строительства из арболитовых панелей.</li>
              <li>Подбор комплектации под выбранный проект.</li>
              <li>Организация доставки, разгрузки и последовательности работ.</li>
            </ul>
          </div>
          <div
            className="art-frame art-frame--wide reveal"
            style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
          >
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={1} label="Дом из арболитовых панелей" />
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Направления работы"
          title="Что включает проект"
          aside={
            <p className="lead">
              Пять взаимосвязанных блоков раскрывают, как устроен подход к строительству дома из
              арболитовых панелей.
            </p>
          }
        />
        <div className="grid grid--3">
          {aboutBlocks.map((block, index) => (
            <article
              key={block.id}
              className="card reveal"
              style={{ '--reveal-delay': `${80 + index * 60}ms` } as React.CSSProperties}
            >
              <p className="card__kicker">{block.kicker}</p>
              <h3 className="card__title">{block.title}</h3>
              <p className="card__text">{block.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="Этапы"
          title="От консультации до завершения работ"
          aside={
            <p className="lead">
              Последовательность работы состоит из восьми этапов. Их состав уточняется для каждого
              проекта и объекта.
            </p>
          }
        />
        <ol className="process-grid">
          {processStages.map((stage) => (
            <li key={stage.id} className="process-step">
              <div className="process-step__head">
                <span className="process-step__num">{stage.num}</span>
                <span className="process-step__time">Этап</span>
              </div>
              <h3 className="process-step__title">{stage.title}</h3>
              <p className="process-step__text">{stage.short}</p>
              <Link className="text-link" to={`/process#${stage.id}`}>
                Подробнее <Icon name="arrow" size={14} />
              </Link>
            </li>
          ))}
        </ol>
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <Link className="btn btn--ghost" to="/process">
            Все этапы строительства <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="Визуализация"
          title="Архитектурные решения"
          aside={
            <p className="lead">
              Каталог показывает, как разные объёмы, этажность и планировочные решения складываются
              в целостный образ загородного дома.
            </p>
          }
        />
        <div className="about-photo-grid">
          <div className="art-frame art-frame--wide reveal">
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={2} label="Двухэтажный дом из арболитовых панелей" />
          </div>
          <div className="grid grid--2">
            <div
              className="art-frame art-frame--tall reveal"
              style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
            >
              <div className="art-frame__grid" />
              <div className="art-frame__corner art-frame__corner--tl" />
              <div className="art-frame__corner art-frame__corner--br" />
              <ProjectArt variant={3} label="Дом с пристройкой" />
            </div>
            <div
              className="art-frame art-frame--tall reveal"
              style={{ '--reveal-delay': '160ms' } as React.CSSProperties}
            >
              <div className="art-frame__grid" />
              <div className="art-frame__corner art-frame__corner--tl" />
              <div className="art-frame__corner art-frame__corner--br" />
              <ProjectArt variant={4} label="Компактный дом с зоной отдыха" />
            </div>
          </div>
        </div>
        <div style={{ marginTop: 24 }}>
          <Link className="btn btn--ghost" to="/projects">
            Открыть каталог проектов <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-section__inner">
          <div>
            <p className="eyebrow">Обратная связь</p>
            <h2 className="cta-section__title">Обсудим ваш будущий дом</h2>
            <p className="lead" style={{ marginTop: 16 }}>
              Расскажите о своих пожеланиях, выберите интересующий проект и обсудите возможные
              варианты комплектации.
            </p>
          </div>
          <div className="cta-section__actions">
            <Link className="btn btn--lime" to="/contacts">
              Обсудить строительство <Icon name="arrow" size={16} />
            </Link>
            <Link className="btn btn--ghost" to="/technology">
              Узнать о технологии <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
