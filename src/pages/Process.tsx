import { Link } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageHero, SectionHead } from '../components/PageHero'
import { ProcessTimeline } from '../components/ProcessTimeline'
import { processStages } from '../data/content'
import { Icon } from '../components/Icon'

export function Process() {
  usePageMeta({
    title: 'Этапы строительства',
    description:
      'От идеи до готового дома: восемь этапов — консультация, обсуждение проекта, выбор проекта, расчёт стоимости, подготовка, доставка, строительство и завершение работ.',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="Этапы строительства"
        title="От идеи до готового дома"
        lead="Последовательная работа над домом из арболитовых панелей включает восемь этапов — от первой консультации и обсуждения требований до строительства и итоговой проверки выполненных работ."
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'Этапы' },
        ]}
        meta={processStages.map((stage) => stage.title)}
        actions={[
          <Link key="consult" className="btn btn--lime" to="/contacts">
            Начать с консультации
            <Icon name="arrow" size={16} />
          </Link>,
          <Link key="projects" className="btn btn--ghost" to="/projects">
            Смотреть проекты
          </Link>,
        ]}
      />

      <section className="section">
        <SectionHead
          eyebrow="Схема работы"
          title="Этапы строительства"
          aside={
            <p className="lead">
              Выберите этап в списке, чтобы познакомиться с его содержанием. На мобильном
              устройстве список доступен в виде горизонтальной ленты.
            </p>
          }
        />
        <ProcessTimeline />
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Важно понимать"
          title="Что влияет на последовательность работ"
          aside={
            <p className="lead">
              Последовательность и состав этапов зависят от проекта, условий участка и
              согласованного объёма работ.
            </p>
          }
        />
        <div className="grid grid--3">
          {[
            {
              kicker: '01 / Проект',
              title: 'Проектные решения',
              text: 'Конструкция дома, соединения элементов и порядок монтажа определяются проектной документацией. Изменения согласуются с проектировщиком.',
            },
            {
              kicker: '02 / Участок',
              title: 'Условия площадки',
              text: 'Доступ к участку, возможность разгрузки и размещения материалов влияют на организацию доставки и последовательность работ.',
            },
            {
              kicker: '03 / Договор',
              title: 'Согласованный объём',
              text: 'Состав работ, комплектация и условия реализации фиксируются индивидуально. Сроки зависят от проекта, объёма работ и организации процесса.',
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
            <Link className="btn btn--ghost" to="/kits">
              Смотреть комплектации <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
