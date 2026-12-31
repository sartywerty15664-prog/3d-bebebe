import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ConstructionScene } from '../components/ConstructionScene'
import { ProjectArt } from '../components/ProjectArt'
import { Accordion } from '../components/Accordion'
import {
  faqs,
  homeFaqIds,
  homeDirections,
  homeAdvantages,
  heroStats,
  projects,
  processStages,
  aboutBlocks,
  technologySteps,
  kitBlocks,
} from '../data/content'
import { Icon } from '../components/Icon'
import type { AccordionItem } from '../components/Accordion'

const faqItems = homeFaqIds
  .map((id) => faqs.find((item) => item.id === id))
  .filter(Boolean) as AccordionItem[]

const featured = projects.slice(0, 3)

export function Home() {
  usePageMeta({
    title: 'Строительство домов из арболитовых панелей',
    description:
      'Арбалит ДВ — строительство домов из арболитовых панелей: архитектурные решения, технология строительства, комплектация, доставка и этапы работы.',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="Арбалит ДВ · арболитовые панели"
        title="Строительство домов из арболитовых панелей"
        lead="Современный подход к строительству загородных домов. Продуманные проекты, арболитовые панели и комплексный подход к реализации строительных решений."
        breadcrumbs={[{ label: 'Главная' }]}
        meta={heroStats.map((item) => `${item.label}: ${item.value}`)}
        actions={[
          <Link key="projects" className="btn btn--lime" to="/projects">
            Смотреть проекты
            <Icon name="arrow" size={16} />
          </Link>,
          <Link key="technology" className="btn btn--ghost" to="/technology">
            Узнать о технологии
          </Link>,
          <Link key="contacts" className="btn btn--ghost" to="/contacts">
            Обсудить строительство
          </Link>,
        ]}
      >
        <ConstructionScene />
      </PageHero>

      <section className="section">
        <SectionHead
          eyebrow="Преимущества"
          title="Продуманный подход к строительству"
          aside={
            <p className="lead">
              Мы объединяем архитектурные решения, современный материал и организацию работ в
              понятную последовательность — от выбора проекта до готового дома.
            </p>
          }
        />
        <div className="grid grid--4">
          {homeAdvantages.map((advantage, index) => (
            <article
              key={advantage.id}
              className="card reveal"
              style={{ '--reveal-delay': `${100 + index * 70}ms` } as React.CSSProperties}
            >
              <p className="card__kicker">{advantage.kicker}</p>
              <h3 className="card__title">{advantage.title}</h3>
              <p className="card__text">{advantage.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <div className="grid grid--split">
          <div>
            <p className="eyebrow">О компании</p>
            <h2 style={{ marginTop: 16 }}>Строительство с продуманным подходом</h2>
            <p className="lead" style={{ marginTop: 22, marginBottom: 18 }}>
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
              {aboutBlocks.map((block) => (
                <li key={block.id}>{block.title}</li>
              ))}
            </ul>
            <div style={{ marginTop: 26 }}>
              <Link className="btn btn--ghost" to="/about">
                Подробнее о компании <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
          <div
            className="art-frame art-frame--wide reveal"
            style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
          >
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={1} label="Дом из арболитовых панелей: архитектурное решение" />
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="Направления"
          title="Основные направления"
          aside={
            <p className="lead">
              Архитектура, технология и комплектация связаны между собой и рассматриваются вместе
              для каждого будущего дома.
            </p>
          }
        />
        <div className="grid grid--3">
          {homeDirections.map((direction, index) => (
            <article
              key={direction.id}
              className="card reveal"
              style={{ '--reveal-delay': `${100 + index * 80}ms` } as React.CSSProperties}
            >
              <div className="card__art" style={{ aspectRatio: '16 / 10', minHeight: 200 }}>
                <ProjectArt variant={index + 2} label={direction.title} />
              </div>
              <div className="card__body">
                <p className="card__kicker">{direction.kicker}</p>
                <h3 className="card__title">{direction.title}</h3>
                <p className="card__text">{direction.text}</p>
                <p className="tiny muted">{direction.meta}</p>
                <Link className="card__link text-link" to={direction.href}>
                  Подробнее <Icon name="arrow" size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Технология"
          title="Технология строительства из арболитовых панелей"
          aside={
            <p className="lead">
              Арболитовые панели представляют собой строительные элементы на основе арболита. Они
              используются при создании стеновых конструкций. Конкретная конструкция дома,
              соединения элементов и порядок монтажа определяются проектной документацией.
            </p>
          }
        />
        <div className="grid grid--split split-reverse">
          <div
            className="art-frame art-frame--tall reveal"
            style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
          >
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={5} label="Сборка дома из арболитовых панелей" />
          </div>
          <div>
            <ol className="sequence-list">
              {technologySteps.map((step, index) => (
                <li
                  key={step.id}
                  className="sequence-list__item reveal"
                  style={{ '--reveal-delay': `${60 + index * 50}ms` } as React.CSSProperties}
                >
                  <span className="sequence-list__num">{step.num}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p className="tiny muted" style={{ marginTop: 4 }}>
                      {step.short}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div style={{ marginTop: 24 }}>
              <Link className="btn btn--ghost" to="/technology">
                Изучить технологию <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="Каталог"
          title="Проекты домов"
          aside={
            <p className="lead">
              Подберите архитектурное решение, которое соответствует вашим представлениям о будущем
              доме. В каталоге представлены различные варианты домов с разной этажностью и
              организацией пространства.
            </p>
          }
        />
        <div className="grid grid--3">
          {featured.map((project, index) => (
            <article
              key={project.slug}
              className="card project-card reveal"
              style={{ '--reveal-delay': `${120 + index * 90}ms` } as React.CSSProperties}
            >
              <Link to={`/projects/${project.slug}`} className="project-card__link">
                <div className="card__art">
                  <ProjectArt variant={project.artVariant} label={project.title} />
                  <span className="pill card__art-badge" style={{ top: 12, right: 12, left: 'auto', bottom: 'auto' }}>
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
                    <span className="tiny muted">{project.floors}</span>
                    <span className="text-link">
                      Подробнее <Icon name="arrow" size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <Link className="btn btn--ghost" to="/projects">
            Смотреть все проекты <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Комплектации"
          title="Комплектация строительства"
          aside={
            <p className="lead">
              Комплектация подбирается с учётом выбранного проекта и необходимых строительных
              элементов. Состав комплекта необходимо согласовать до начала реализации проекта.
            </p>
          }
        />
        <div className="grid grid--3">
          {kitBlocks.map((block, index) => (
            <article
              key={block.id}
              className="card reveal"
              style={{ '--reveal-delay': `${80 + index * 60}ms` } as React.CSSProperties}
            >
              <p className="card__kicker">{block.num}</p>
              <h3 className="card__title">{block.title}</h3>
              <p className="card__text">{block.text}</p>
            </article>
          ))}
          <article className="card reveal" style={{ '--reveal-delay': '380ms' } as React.CSSProperties}>
            <p className="card__kicker">06 / Подход</p>
            <h3 className="card__title">Согласование до начала работ</h3>
            <p className="card__text">
              Состав комплектации и условия поставки обсуждаются заранее, чтобы каждый элемент
              соответствовал выбранному проекту.
            </p>
            <Link className="card__link text-link" to="/kits">
              Подробнее о комплектации <Icon name="arrow" size={14} />
            </Link>
          </article>
        </div>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="Этапы"
          title="От идеи до готового дома"
          aside={
            <p className="lead">
              Восемь последовательных этапов помогают выстроить работу над будущим домом: от
              первой консультации до итоговой проверки выполненных работ.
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
          <Link className="btn btn--lime" to="/process">
            Подробнее об этапах <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="FAQ" title="Часто задаваемые вопросы" />
        <Accordion items={faqItems} defaultOpenId={faqItems[0]?.id} idPrefix="home-faq" />
        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <Link className="btn btn--ghost" to="/faq">
            Все вопросы и ответы <Icon name="arrow" size={16} />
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
            <Link className="btn btn--ghost" to="/projects">
              Смотреть проекты <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
