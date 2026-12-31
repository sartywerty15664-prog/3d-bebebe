import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ProjectArt } from '../components/ProjectArt'
import { Icon } from '../components/Icon'

export function About() {
  usePageMeta({ title: 'О компании', description: 'О компании Арбалит ДВ: арболитовые панели, дома по проекту и конструкторские наборы. Подходы к качеству, материалам и сотрудничеству.' })
  return (
    <Layout>
      <PageHero
        eyebrow="О компании"
        title="Арбалит ДВ: арболит, панели, монтаж"
        lead={
          'Мы работаем с арболитовыми панелями, домами по проекту и конструкторскими наборами. ' +
          'Для каждого объекта подбираем технологию и последовательность работ.'
        }
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'О компании' },
        ]}
        meta={['О компании', 'Арболит', 'Дома по проекту', 'Конструкторские наборы']}
        actions={[
          <Link key="consult" className="btn btn--lime" to="/contacts">
            Связаться с нами
            <Icon name="arrow" size={16} />
          </Link>,
        ]}
        footnote={
          <span className="demo-pill">Демо-контент</span>
        }
      />

      <section className="section">
        <SectionHead eyebrow="Введение" title="Кем мы работаем" />
        <div className="grid grid--split">
          <div>
            <p className="lead" style={{ marginBottom: 18 }}>
              Компания ориентирована на строительство из арболитовых панелей: стен, перегородок и
              элементов зданий. Мы работаем с проектами клиентов, подбираем комплектацию и ведём
              объекты от обсуждения до монтажа.
            </p>
            <p className="lead">
              В демонстрационном сайте мы не приводим историю компании, количество объектов, сертификаты
              или статистику, чтобы не создавать неподтверждённых сведений.
            </p>
          </div>
          <div className="art-frame art-frame--wide reveal" style={{ '--reveal-delay': '120ms' } as React.CSSProperties} >
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={1} label="Архитектурная визуализация: пример" />
          </div>
        </div>
      </section>

      <section className="section--tight">
        <SectionHead eyebrow="Специализация" title="Чем мы занимаемся" />
        <div className="grid grid--3">
          {[
            {
              kicker: 'Панели',
              title: 'Стены и перегородки из арболита',
              text: 'Монтаж панелей и элементов по согласованной схеме. Конкретные параметры зависят от проекта и документации производителя.',
            },
            {
              kicker: 'Проекты',
              title: 'Дома по проекту',
              text: 'Сопровождение проектных решений: проверка применимости, выбор элементов, логистика и порядок работ.',
            },
            {
              kicker: 'Наборы',
              title: 'Конструкторские наборы',
              text: 'Комплектация панелей и сопутствующих элементов под задачу. Состав уточняется до начала работ.',
            },
          ].map((item, index) => (
            <article key={item.kicker} className="card reveal" style={{ '--reveal-delay': `${100 + index * 80}ms` } as React.CSSProperties}>
              <p className="card__kicker">{item.kicker}</p>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__text">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Подход" title="Как мы работаем" />
        <div className="grid grid--4">
          {[
            'Обсуждение требований',
            'Подбор технологии и элементов',
            'Подготовка и поставка',
            'Монтаж и сдача',
          ].map((item, index) => (
            <article key={item} className="card reveal" style={{ '--reveal-delay': `${80 + index * 70}ms` } as React.CSSProperties}>
              <div className="card__kicker">{index + 1}</div>
              <h3 className="card__title" style={{ fontSize: '1rem' }}>{item}</h3>
            </article>
          ))}
        </div>
        <p className="tiny muted" style={{ marginTop: 20 }}>
          Последовательность этапов зависит от объекта. Подробнее — на странице «Процесс».
        </p>
      </section>

      <section className="section">
        <SectionHead eyebrow="Визуализация" title="Образ компании" />
        <div className="about-photo-grid">
          <div className="art-frame art-frame--wide reveal">
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={2} label="Пример оформления раздела" />
          </div>
          <div className="grid grid--2">
            <div className="art-frame art-frame--tall reveal" style={{ '--reveal-delay': '100ms' } as React.CSSProperties} >
              <div className="art-frame__grid" />
              <div className="art-frame__corner art-frame__corner--tl" />
              <div className="art-frame__corner art-frame__corner--br" />
              <ProjectArt variant={3} label="Пример оформления раздела" />
            </div>
            <div className="art-frame art-frame--tall reveal" style={{ '--reveal-delay': '160ms' } as React.CSSProperties} >
              <div className="art-frame__grid" />
              <div className="art-frame__corner art-frame__corner--tl" />
              <div className="art-frame__corner art-frame__corner--br" />
              <ProjectArt variant={4} label="Пример оформления раздела" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Направления" title="Что мы предлагаем" />
        <div className="grid grid--3">
          {[
            { title: 'Дома из панелей', text: 'Монтаж стен и перегородок из арболитовых панелей.' },
            { title: 'Дома по проекту', text: 'Работа с архитектурными и проектными решениями.' },
            { title: 'Конструкторские наборы', text: 'Комплектация под задачу с уточнением состава.' },
          ].map((item, index) => (
            <article key={item.title} className="card reveal" style={{ '--reveal-delay': `${100 + index * 90}ms` } as React.CSSProperties}>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__text">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <SectionHead eyebrow="Обратная связь" title="Связаться с компанией" />
          <div className="cta-section__actions">
            <Link className="btn btn--lime" to="/contacts">
              Запросить консультацию <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}