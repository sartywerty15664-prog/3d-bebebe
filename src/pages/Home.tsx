import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ConstructionScene } from '../components/ConstructionScene'
import { ProjectArt } from '../components/ProjectArt'
import { Accordion } from '../components/Accordion'
import { Reveal } from '../components/Reveal'
import {
  faqs,
  heroCta,
  heroMarquee,
  heroMetrics,
  homeDirections,
  homeAdvantages,
  kitBlocks,
  processStages,
  projects,
} from '../data/content'
import { Icon } from '../components/Icon'
import type { AccordionItem } from '../components/Accordion'

const faqItems = [
  'faq-panels-1',
  'faq-panels-2',
  'faq-projects-1',
  'faq-projects-3',
  'faq-kits-1',
  'faq-kits-2',
  'faq-delivery-1',
  'faq-construction-2',
  'faq-construction-3',
  'faq-pricing-2',
  'faq-cooperation-1',
  'faq-cooperation-3',
]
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
      <section className="scene-section">
        <div className="container">
          <div className="scene-section__head">
            <p className="eyebrow">Монтаж</p>
            <h2 className="scene-section__title">Как собирается дом блок за блоком</h2>
            <p className="lead">
              Бетон замешивается, укладывается в кассету, кран поднимает блок и ставит его на
              стену. Прокручивайте — на каждом шаге появляется новый блок и меняется стадия.
            </p>
          </div>
          <ConstructionScene />
        </div>
      </section>

      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow">Арбалит ДВ · строительство домов из арболитовых панелей</p>
            <h1 className="hero__title">
              Дом из готовых
              <span className="hero__title-accent"> арболитовых панелей</span>
            </h1>
            <p className="hero__lead">
              Проектируем, подбираем комплектацию и организуем строительство: от архитектурного
              решения до монтажа панелей, доставки и завершения работ. Прозрачный состав,
              понятные этапы и одна точка ответственности.
            </p>
            <div className="hero__actions">
              {heroCta.map((action) => (
                <Link
                  key={action.href}
                  className={action.primary ? 'btn btn--lime' : 'btn btn--ghost'}
                  to={action.href}
                >
                  {action.label}
                  <Icon name="arrow" size={16} />
                </Link>
              ))}
            </div>
            <div className="hero__metrics">
              {heroMetrics.map((metric) => (
                <div className="hero__metric" key={metric.label}>
                  <span className="hero__metric-value">
                    {metric.value}
                    {metric.suffix}
                  </span>
                  <span className="hero__metric-label">{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero__visual">
            <ConstructionScene />
          </div>
        </div>
        <div className="hero__marquee" aria-hidden="true">
          <div className="hero__marquee-track">
            {[...heroMarquee, ...heroMarquee].map((item, index) => (
              <span key={`${item}-${index}`} className="hero__marquee-item">
                {item}
                <Icon name="arrow-up-right" size={14} />
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="Преимущества"
          title="Продуманный подход к строительству"
          aside={
            <p className="lead">
              Мы объединяем архитектурные решения, материал и организацию работ в понятную
              последовательность — от выбора проекта до готового дома. Важно, чтобы каждая часть
              комплектации связана с проектом, а не разбиралась по ходу работ.
            </p>
          }
        />
        <div className="grid grid--4">
          {homeAdvantages.map((advantage, index) => (
            <Reveal as="article" key={advantage.id} className="card" delay={index * 70}>
              <p className="card__kicker">{advantage.kicker}</p>
              <h3 className="card__title">{advantage.title}</h3>
              <p className="card__text">{advantage.text}</p>
              <p className="tiny muted card__meta">{advantage.meta}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <div className="grid grid--split">
          <div>
            <p className="eyebrow">О компании</p>
            <h2 style={{ marginTop: 16 }}>Строительство с продуманным подходом</h2>
            <p className="lead" style={{ marginTop: 22, marginBottom: 18 }}>
              Арбалит ДВ — работа в направлении строительства домов из арболитовых панелей. Мы
              показываем архитектурные решения, объясняем технологию и помогаем подобрать
              комплектацию для конкретного дома, чтобы заказчик понимал, что происходит на каждом
              этапе и что связано с проектом.
            </p>
            <p className="lead" style={{ marginBottom: 22 }}>
              Это важно при работе с готовыми панелями: состав элементов, порядок монтажа и
              организация доставки зависят от проекта и условий площадки. Поэтому информация на
              сайте разделена на понятные блоки — материал, проекты, комплектацию и этапы, — чтобы
              можно было перейти к нужному разделу без лишней суеты.
            </p>
            <ul className="checklist">
              <li>Архитектурные решения с разной этажностью и планировкой.</li>
              <li>Знакомство с технологией строительства из арболитовых панелей.</li>
              <li>Подбор комплектации под выбранный проект.</li>
              <li>Организация доставки, разгрузки и последовательности работ.</li>
            </ul>
            <div style={{ marginTop: 26, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link className="btn btn--ghost" to="/about">
                Подробнее о компании <Icon name="arrow" size={16} />
              </Link>
              <Link className="btn btn--lime" to="/projects">
                Каталог проектов
              </Link>
            </div>
          </div>
          <Reveal className="art-frame art-frame--wide" delay={120}>
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={1} label="Дом из арболитовых панелей: архитектурное решение" caption="Архитектурное решение: объём, проёмы и связь зон" />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="Направления"
          title="Что мы делаем"
          aside={
            <p className="lead">
              Архитектура, технология и комплектация связаны между собой и рассматриваются вместе
              для каждого будущего дома. Вместо общего описания ниже — четыре конкретных направления
              работы.
            </p>
          }
        />
        <div className="grid grid--4">
          {homeDirections.map((direction, index) => (
            <Reveal as="article" key={direction.id} className="card card--link" delay={index * 70}>
              <div className="card__art" style={{ aspectRatio: '16 / 10', minHeight: 180 }}>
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
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Технология"
          title="Технология строительства из арболитовых панелей"
          aside={
            <p className="lead">
              Арболитовые панели — готовые стеновые элементы на основе арболита. Конкретная
              конструкция дома, соединения элементов и порядок монтажа определяются проектной
              документацией, а параметры материала — документацией производителя.
            </p>
          }
        />
        <div className="grid grid--split split-reverse">
          <Reveal className="art-frame art-frame--tall" delay={100}>
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={5} label="Сборка дома из арболитовых панелей" caption="Сборка: объём, проёмы и последовательность монтажа" />
          </Reveal>
          <div>
            <ol className="sequence-list">
              {processStages.map((step, index) => (
                <Reveal as="li" key={step.id} className="sequence-list__item" delay={index * 40}>
                  <span className="sequence-list__num">{step.num}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p className="tiny muted" style={{ marginTop: 4 }}>
                      {step.short}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link className="btn btn--ghost" to="/technology">
                Изучить технологию <Icon name="arrow" size={16} />
              </Link>
              <Link className="btn btn--lime" to="/process">
                Все этапы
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
              Шесть архитектурных решений: одноэтажные дома, двухэтажные дома, дома с пристройкой
              и дом с гаражом. Для каждого проекта есть описание, особенности архитектуры и
              отдельная страница с деталями.
            </p>
          }
        />
        <div className="grid grid--3">
          {featured.map((project, index) => (
            <Reveal as="article" key={project.slug} className="card project-card" delay={index * 80}>
              <Link to={`/projects/${project.slug}`} className="project-card__link">
                <div className="card__art">
                  <ProjectArt variant={project.artVariant} label={project.title} />
                  <span className="pill card__art-badge">{project.floors}</span>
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
            </Reveal>
          ))}
        </div>
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <Link className="btn btn--ghost" to="/projects">
            Смотреть все шесть проектов <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Комплектации"
          title="Комплектация строительства"
          aside={
            <p className="lead">
              Комплектация подбирается с учётом выбранного проекта и необходимых элементов. Состав
              комплектации и условия поставки согласуются до начала работ, поэтому состав не
              предполагается универсальным.
            </p>
          }
        />
        <div className="grid grid--3">
          {kitBlocks.map((block, index) => (
            <Reveal as="article" key={block.id} className="card" delay={index * 60}>
              <p className="card__kicker">{block.num}</p>
              <h3 className="card__title">{block.title}</h3>
              <p className="card__text">{block.text}</p>
            </Reveal>
          ))}
          <Reveal as="article" className="card card--link" delay={360}>
            <p className="card__kicker">06 / Согласование</p>
            <h3 className="card__title">Состав до начала работ</h3>
            <p className="card__text">
              Перечень элементов, условия поставки и порядок разгрузки согласуются до начала
              реализации проекта. Так состав приходится на проект и объект, а не на общий шаблон.
            </p>
            <Link className="card__link text-link" to="/kits">
              Подробнее о комплектации <Icon name="arrow" size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="Этапы"
          title="От идеи до готового дома"
          aside={
            <p className="lead">
              Восемь этапов помогают выстроить работу над будущим домом: от первой консультации
              и обсуждения требований до расчёта, подготовки, доставки, строительства и итоговой
              проверки.
            </p>
          }
        />
        <ol className="process-grid">
          {processStages.map((stage, index) => (
            <Reveal as="li" key={stage.id} className="process-step" delay={index * 40}>
              <div className="process-step__head">
                <span className="process-step__num">{stage.num}</span>
                <span className="process-step__time">Этап</span>
              </div>
              <h3 className="process-step__title">{stage.title}</h3>
              <p className="process-step__text">{stage.short}</p>
              <Link className="text-link" to={`/process#${stage.id}`}>
                Подробнее <Icon name="arrow" size={14} />
              </Link>
            </Reveal>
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
              варианты комплектации. Так вы сможете определить следующий шаг без лишних шагов.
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
