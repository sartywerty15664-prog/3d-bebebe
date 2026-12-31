import { Link, useSearchParams } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ConstructionScene } from '../components/ConstructionScene'
import { ProjectArt } from '../components/ProjectArt'
import { Accordion } from '../components/Accordion'
import { faqs, homeFaqIds, homeDirections, homeAdvantages, heroStats, projects, processStages } from '../data/content'
import { Icon } from '../components/Icon'
import type { AccordionItem } from '../components/Accordion'

const faqItems = homeFaqIds.map((id) => faqs.find((item) => item.id === id)).filter(Boolean) as AccordionItem[]

export function Home() {
  usePageMeta({ title: 'Арболитовые панели и дома: демо-сайт', description: 'Арбалит ДВ — демонстрационный сайт: арболитовые панели, дома по проекту и конструкторские наборы. Все проекты и данные — примеры.' })
  const [searchParams] = useSearchParams()
  const topic = searchParams.get('topic')
  const featured = projects.slice(0, 3)

  return (
    <Layout>
      <PageHero
        eyebrow="Арбалит · панели · дом под ключ"
        title="Дом, который собирается из готовых панелей"
        lead={
          'Арбалит ДВ проектирует и монтирует конструкции из арболитовых панелей. Мы помогаем выбрать ' +
          'решение, собрать конструкторский набор и провести объект от первого обсуждения до сдачи.'
        }
        breadcrumbs={[{ label: 'Главная' }]}
        meta={heroStats.map((item) => `${item.label}: ${item.value}`)}
        actions={[
          <Link key="consult" className="btn btn--lime" to="/contacts">
            Обсудить объект
            <Icon name="arrow" size={16} />
          </Link>,
          <Link key="projects" className="btn btn--ghost" to="/projects">
            Проекты
          </Link>,
        ]}
        footnote={
          <>
            <span className="demo-pill">Демо-контент</span>
            {topic ? (
              <span>Переданная тема: {topic}</span>
            ) : (
              <span>Проекты, контакты и компания показаны как примеры оформления.</span>
            )}
          </>
        }
      >
        <ConstructionScene />
      </PageHero>

      <section className="section">
        <SectionHead
          eyebrow="О компании"
          title="Что мы делаем"
          aside={
            <p className="lead">
              Мы не продаём универсальные решения. Для каждого объекта подбираем технологию, объём и
              последовательность работ, которые соответствуют проекту и условиям.
            </p>
          }
        />
        <div className="grid grid--split">
          <div>
            <p className="lead" style={{ marginBottom: 22 }}>
              Арболит — стройматериал на основе древесного заполнителя и цементного вяжущего. Панели из
              него изготавливают готовыми элементами, а на объекте их устанавливают в согласованной
              последовательности. Так часть работ выносится за пределы стройки, а монтаж становится
              более предсказуемым.
            </p>
            <ul className="checklist">
              <li>Дома и помещения из арболитовых панелей.</li>
              <li>Работа с проектами и архитектурными решениями.</li>
              <li>Конструкторские наборы и комплектация.</li>
              <li>Сопровождение от обсуждения до монтажа.</li>
            </ul>
            <Link className="btn btn--ghost" to="/about">
              Подробнее о компании <Icon name="arrow" size={16} />
            </Link>
          </div>
          <div className="art-frame art-frame--wide reveal" style={{ '--reveal-delay': '150ms' } as React.CSSProperties} >
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={1} label="Дома из арболитовых панелей: пример оформления" />
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Направления" title="Основные направления" />
        <div className="grid grid--3">
          {homeDirections.map((direction, index) => {
            const linkHref =
              direction.id === 'panels' ? '/technology' : direction.id === 'projects' ? '/projects' : '/kits'
            return (
              <article key={direction.id} className="card reveal" style={{ '--reveal-delay': `${100 + index * 80}ms` } as React.CSSProperties}>
                <div className="card__art" style={{ aspectRatio: '16 / 10', minHeight: 200 }}>
                  <ProjectArt variant={index + 2} label={direction.title} />
                </div>
                <div className="card__body">
                  <p className="card__kicker">{direction.kicker}</p>
                  <h3 className="card__title">{direction.title}</h3>
                  <p className="card__text">{direction.text}</p>
                  <p className="tiny muted">{direction.meta}</p>
                  <Link className="card__link text-link" to={linkHref}>
                    Подробнее <Icon name="arrow" size={14} />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section--tight">
        <SectionHead eyebrow="Технология" title="Арболит вкратце" />
        <div className="grid grid--split split-reverse">
          <div className="art-frame art-frame--tall reveal">
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={5} label="Сборка панелей: пример оформления" />
          </div>
          <div>
            <ul className="checklist">
              <li>Панели формируются из древесного заполнителя и цементного вяжущего.</li>
              <li>Готовые элементы доставляются на объект и монтируются по схеме.</li>
              <li>Конкретные параметры зависят от производителя и проекта.</li>
              <li>Все неопределённые характеристики нужно уточнять перед работой.</li>
            </ul>
            <div className="note" style={{ marginTop: 20 }}>
              Визуализация на странице иллюстративна и не является расчётными данными.
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Каталог" title="Примеры проектов" />
        <div className="grid grid--3">
          {featured.map((project, index) => (
            <article key={project.slug} className="card project-card reveal" style={{ '--reveal-delay': `${120 + index * 90}ms` } as React.CSSProperties}>
              <Link to={`/projects/${project.slug}`} className="project-card__link">
                <div className="card__art">
                  <ProjectArt variant={project.artVariant} label={project.title} />
                  <span className="card__art-badge demo-pill" style={{ top: 12, right: 12, left: 'auto', bottom: 'auto' }}>Демо-проект</span>
                  <div className="card__art-caption">
                    <span>{project.category}</span>
                    <span>{project.short.split(' ').slice(0, 4).join(' ')}…</span>
                  </div>
                </div>
                <div className="card__body">
                  <h3 className="card__title">{project.title}</h3>
                  <p className="card__text">{project.short}</p>
                  <div className="card__foot">
                    <span className="tiny muted">Площадь: уточняется</span>
                    <span className="text-link">Смотреть демо-карточку <Icon name="arrow" size={14} /></span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <div style={{ marginTop: 14, textAlign: 'center' }}>
          <Link className="btn btn--ghost" to="/projects">
            Весь каталог демо-проектов <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="Процесс"
          title="От обсуждения до сдачи"
          aside={<p className="lead">Восемь этапов. Последовательность и состав работ зависят от объекта, проекта и договора; сроки на сайте не обещаются.</p>}
        />
        <ol className="process-grid">
          {processStages.map((stage, index) => (
            <li key={stage.id} className="process-step">
              <div className="process-step__head">
                <span className="process-step__num">{stage.num}</span>
                <span className="process-step__time">Этап {index + 1} из {processStages.length}</span>
              </div>
              <h3 className="process-step__title">{stage.title}</h3>
              <p className="process-step__text">{stage.short}</p>
              <p className="process-step__detail">{stage.description}</p>
              <Link className="text-link" to={`/process#${stage.id}`}>
                Открыть этап <Icon name="arrow" size={14} />
              </Link>
            </li>
          ))}
        </ol>
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <Link className="btn btn--lime" to="/process">
            Подробнее о процессе <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Преимущества" title="На что мы опираемся" />
        <div className="grid grid--4">
          {homeAdvantages.map((advantage, index) => (
            <article key={advantage.id} className="card reveal" style={{ '--reveal-delay': `${100 + index * 70}ms` } as React.CSSProperties}>
              <p className="card__kicker">{advantage.kicker}</p>
              <h3 className="card__title">{advantage.title}</h3>
              <p className="card__text">{advantage.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Вопросы" title="Часто спрашивают" />
        <Accordion items={faqItems} defaultOpenId={faqItems[0]?.id ?? undefined} idPrefix="home-faq" />
        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <Link className="btn btn--ghost" to="/faq">
            Весь раздел FAQ <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-section__inner">
          <div>
            <p className="eyebrow">Обратная связь</p>
            <h2 className="cta-section__title">Обсудим ваш объект</h2>
            <p className="lead" style={{ marginTop: 16 }}>
              Опишите задачу: что нужно построить, что уже есть и какие ограничения важны. Дальше
              мы уточним вводные и предложим следующий шаг. Консультация не заменяет расчёт.
            </p>
          </div>
          <div className="cta-section__actions">
            <Link className="btn btn--lime" to="/contacts">
              Запросить консультацию <Icon name="arrow" size={16} />
            </Link>
            <Link className="btn btn--ghost" to="/projects">
              Каталог проектов <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}