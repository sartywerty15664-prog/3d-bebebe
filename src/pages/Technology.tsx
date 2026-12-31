import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ProjectArt } from '../components/ProjectArt'
import { Accordion } from '../components/Accordion'
import { TechnologyScheme } from '../components/TechnologyScheme'
import { Reveal } from '../components/Reveal'
import { techFaq, technologyPrinciples, technologySteps } from '../data/content'
import { Icon } from '../components/Icon'

export function Technology() {
  usePageMeta({
    title: 'Технология строительства',
    description:
      'Технология строительства из арболитовых панелей: подготовка проекта и основания, поставка панелей, монтаж стеновых элементов, конструктивные элементы и завершение сборки дома.',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="Технология"
        title="Технология строительства из арболитовых панелей"
        lead="Арболитовые панели — готовые строительные элементы на основе арболита. Они применяются для стеновых конструкций. Конкретная конструкция дома, соединения элементов и порядок монтажа определяются проектной документацией."
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'Технология' },
        ]}
        meta={['Арболитовые панели', 'Подготовка основания', 'Поставка и монтаж', 'Завершение сборки']}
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
        <SectionHead
          eyebrow="Материал"
          title="Что такое арболитовые панели"
          aside={
            <p className="lead">
              Арболит — материал на основе древесного заполнителя и цементного вяжущего. Из него
              изготавливают панели, которые применяются для стеновых конструкций жилых домов.
            </p>
          }
        />
        <div className="grid grid--split">
          <div>
            <p className="lead" style={{ marginBottom: 18 }}>
              Арболитовые панели представляют собой готовые строительные элементы. Их изготавливают
              до начала работ, поэтому строительство начинается с организации поставки, разгрузки
              и установки элементов по проекту. Конкретная конструкция дома, соединения элементов
              и порядок монтажа определяются проектной документацией.
            </p>
            <ul className="checklist">
              <li>Основа материала — древесный заполнитель и цементное вяжущее.</li>
              <li>Панели применяются для создания стеновых конструкций.</li>
              <li>Состав и характеристики уточняются в документации производителя.</li>
              <li>Проект определяет конструкцию дома и последовательность монтажа.</li>
            </ul>
            <div className="note" style={{ marginTop: 22 }}>
              Технические характеристики материала, размеры и условия применения следует уточнять
              в документации производителя и проектной документации конкретного дома. На сайте не
              приводятся неподтверждённые параметры.
            </div>
          </div>
          <Reveal className="art-frame art-frame--wide" delay={120}>
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={1} label="Арболитовые панели в конструкции дома" caption="Панели как стеновые элементы в архитектурном решении" />
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Схема"
          title="Последовательность строительства"
          aside={
            <p className="lead">
              Шесть этапов объединяют подготовку, поставку, монтаж и завершение сборки дома в
              последовательный процесс. Схема показывает логику шагов, а не заменяет проект.
            </p>
          }
        />
        <TechnologyScheme />
      </section>

      <section className="section">
        <SectionHead
          eyebrow="Этапы технологии"
          title="Как проходит строительство"
          aside={
            <p className="lead">
              Каждый этап опирается на проектную документацию и согласованный состав работ.
              Ниже — что происходит на каждом шаге и что проверяется по ходу.
            </p>
          }
        />
        <div className="tech-grid">
          {technologySteps.map((step, index) => (
            <Reveal as="article" key={step.id} className="tech-cell" delay={index * 45}>
              <span className="tech-cell__num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <ul className="checklist">
                {step.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Принципы"
          title="На что опирается технология"
          aside={
            <p className="lead">
              Общие принципы помогают понять логику строительства, не заменяя проектную
              документацию. Они показывают, почему состав комплектации и порядок работ связаны с
              решением по дому.
            </p>
          }
        />
        <div className="grid grid--4">
          {technologyPrinciples.map((item, index) => (
            <Reveal as="article" key={item.title} className="card" delay={index * 70}>
              <p className="card__kicker">{item.kicker}</p>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__text">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="Применение"
          title="Где применяются панели"
          aside={
            <p className="lead">
              Область применения конкретных панелей зависит от их типа, проекта и требований к
              конструкции. Поэтому применимость элемента проверяется в рамках проекта, а не только
              по общему названию материала.
            </p>
          }
        />
        <div className="grid grid--split">
          <div>
            <ul className="checklist">
              <li>Стеновые конструкции жилых домов из арболитовых панелей.</li>
              <li>Элементы, предусмотренные проектом, с учётом нагрузок и назначения.</li>
              <li>Монтаж после подготовки основания и организации поставки.</li>
              <li>Взаимодействие с последующими кровельными, инженерными и отделочными этапами.</li>
            </ul>
            <p className="tiny muted" style={{ marginTop: 18 }}>
              Возможность использования панелей для конкретных элементов проверяется в рамках
              проекта. Технические параметры уточняются в документации производителя.
            </p>
            <div style={{ marginTop: 22, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link className="btn btn--ghost" to="/projects">
                Смотреть проекты домов <Icon name="arrow" size={16} />
              </Link>
              <Link className="btn btn--lime" to="/kits">
                Состав комплектации
              </Link>
            </div>
          </div>
          <Reveal className="art-frame art-frame--wide" delay={120}>
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={2} label="Дом из арболитовых панелей: архитектурное решение" caption="Применение: стены, объём и архитектурные детали" />
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead eyebrow="Вопросы" title="Технические вопросы" />
        <Accordion items={techFaq} idPrefix="tech-faq" />
      </section>

      <section className="cta-section">
        <div className="container cta-section__inner">
          <div>
            <p className="eyebrow">Обратная связь</p>
            <h2 className="cta-section__title">Обсудим ваш будущий дом</h2>
            <p className="lead" style={{ marginTop: 16 }}>
              Расскажите о своих пожеланиях, выберите интересующий проект и обсудите возможные
              варианты комплектации. Так вы сможете понять, какие шаги нужны для вашего случая.
            </p>
          </div>
          <div className="cta-section__actions">
            <Link className="btn btn--lime" to="/contacts">
              Обсудить строительство <Icon name="arrow" size={16} />
            </Link>
            <Link className="btn btn--ghost" to="/kits">
              Подробнее о комплектации <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
