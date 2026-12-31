import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ProjectArt } from '../components/ProjectArt'
import { Reveal } from '../components/Reveal'
import {
  aboutBlocks,
  economySummary,
  investorNote,
  kitPriceRows,
  manufacturingFacts,
  processStages,
  productionStages,
  technologyProductRows,
} from '../data/content'
import { Icon } from '../components/Icon'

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
        <SectionHead
          eyebrow="О компании"
          title="Наш подход"
          aside={
            <p className="lead">
              Арбалит ДВ работает в направлении строительства домов из арболитовых панелей.
              Понятия «материал», «проект» и «комплектация» здесь связаны: от решения по дома
              зависит состав панелей и дополнительных элементов, а от состава — последовательность
              поставки и монтажа.
            </p>
          }
        />
        <div className="grid grid--split">
          <div>
            <p className="lead" style={{ marginBottom: 18 }}>
              Строительство домов из арболитовых панелей начинается не с бетонных форм на площадке,
              а с подготовки: проект определяет состав элементов, а организация работ — порядок
              поставки, разгрузки и монтажа. Это делает процесс более предсказуемым, если
              проектная и техническая информация получены заранее.
            </p>
            <p className="lead" style={{ marginBottom: 22 }}>
              На сайте собрана информация, которая помогает познакомиться с особенностями
              строительства и возможными вариантами реализации проекта. Мы показываем не только
              идею дома, но и то, из чего складывается работа: материалы, комплектация, логистика
              и последовательность этапов.
            </p>
            <ul className="checklist">
              <li>Архитектурные решения с разной этажностью и планировкой.</li>
              <li>Знакомство с технологией строительства из арболитовых панелей.</li>
              <li>Подбор комплектации под выбранный проект.</li>
              <li>Организация доставки, разгрузки и последовательности работ.</li>
            </ul>
          </div>
          <Reveal className="art-frame art-frame--wide" delay={120}>
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={1} label="Дом из арболитовых панелей" caption="Основное направление: стеновые конструкции из готовых панелей" />
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Направления работы"
          title="Что включает проект"
          aside={
            <p className="lead">
              Пять взаимосвязанных блоков раскрывают, как устроен подход к строительству дома из
              арболитовых панелей: от направления деятельности до этапов работы.
            </p>
          }
        />
        <div className="grid grid--3">
          {aboutBlocks.map((block, index) => (
            <Reveal as="article" key={block.id} className="card" delay={index * 60}>
              <p className="card__kicker">{block.kicker}</p>
              <h3 className="card__title">{block.title}</h3>
              <p className="card__text">{block.text}</p>
            </Reveal>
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
              проекта и объекта, но общая логика шагов помогает понять, что нужно решить на каждом
              этапе.
            </p>
          }
        />
        <ol className="process-grid">
          {processStages.map((stage, index) => (
            <Reveal as="li" key={stage.id} className="process-step" delay={index * 30}>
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
          <Link className="btn btn--ghost" to="/process">
            Все этапы строительства <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Визуализация"
          title="Архитектурные решения"
          aside={
            <p className="lead">
              Каталог показывает, как разные объёмы, этажность и планировочные решения складываются
              в целостный образ загородного дома. Для каждого проекта подробности раскрыты
              отдельно.
            </p>
          }
        />
        <div className="about-photo-grid">
          <Reveal className="art-frame art-frame--wide">
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={2} label="Двухэтажный дом из арболитовых панелей" caption="Двухэтажное решение: разделение общей и приватной зон по уровням" />
          </Reveal>
          <div className="grid grid--2">
            <Reveal className="art-frame art-frame--tall" delay={100}>
              <div className="art-frame__grid" />
              <div className="art-frame__corner art-frame__corner--tl" />
              <div className="art-frame__corner art-frame__corner--br" />
              <ProjectArt variant={3} label="Дом с пристройкой" caption="Дом с пристройкой: основной объём и дополнительная зона" />
            </Reveal>
            <Reveal className="art-frame art-frame--tall" delay={160}>
              <div className="art-frame__grid" />
              <div className="art-frame__corner art-frame__corner--tl" />
              <div className="art-frame__corner art-frame__corner--br" />
              <ProjectArt variant={4} label="Компактный дом с зоной отдыха" caption="Компактный дом: простая планировка без лестниц" />
            </Reveal>
          </div>
        </div>
        <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link className="btn btn--ghost" to="/projects">
            Открыть каталог проектов <Icon name="arrow" size={16} />
          </Link>
          <Link className="btn btn--lime" to="/kits">
            Как устроена комплектация
          </Link>
        </div>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="Производство"
          title="Пеноарболит: что делаем и как это считается"
          aside={
            <p className="lead">
              Производство — ангар 30×16 м (480 м²) в г. Хабаровске. Продукция — пеноарболитовые
              панели и готовые домокомплекты. Ниже параметры материала, цепочка работ и экономика
              проекта; всё взято из инвестиционного документа 2026 года.
            </p>
          }
        />
        <div className="grid grid--4">
          {manufacturingFacts.map((fact, index) => (
            <Reveal as="article" key={fact.label} className="card" delay={index * 50}>
              <p className="card__kicker">{fact.label}</p>
              <p className="card__title" style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.5 }}>
                {fact.value}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="grid grid--split" style={{ marginTop: 32 }}>
          <Reveal className="card">
            <h3 style={{ marginBottom: 14 }}>Пеноарболит в панелях против классического арболита</h3>
            <div className="table-wrap">
              <table className="data-table">
                <caption>
                  Сравнение по данным инвестиционного проекта: пеноарболит (D450–D550) и классический
                  блочный арболит (D550–D650)
                </caption>
                <thead>
                  <tr>
                    <th>Показатель</th>
                    <th>Классический арболит</th>
                    <th>Пеноарболит в панелях</th>
                  </tr>
                </thead>
                <tbody>
                  {technologyProductRows.map((row) => (
                    <tr key={row.parameter}>
                      <td>{row.parameter}</td>
                      <td>{row.classic}</td>
                      <td>{row.panel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="tiny muted" style={{ marginTop: 16 }}>
              Параметры приведены как условия проекта и не заменяют протоколы испытаний и
              документацию производителя конкретной партии.
            </p>
          </Reveal>
          <Reveal className="card" delay={100}>
            <h3 style={{ marginBottom: 14 }}>Технологическая цепочка</h3>
            <ol className="sequence-list">
              {productionStages.map((stage) => (
                <li key={stage.num} className="sequence-list__item">
                  <span className="sequence-list__num">{stage.num}</span>
                  <div>
                    <strong>{stage.title}</strong>
                    <p className="tiny muted" style={{ marginTop: 6 }}>
                      {stage.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className="grid grid--split" style={{ marginTop: 24 }}>
          <Reveal className="card">
            <h3 style={{ marginBottom: 14 }}>Цена типового комплекта (отпускная 15 000 ₽/м³)</h3>
            <div className="table-wrap">
              <table className="data-table">
                <caption>
                  Типовые домокомплекты: объём, вес и цена на заводе с доставкой до Хабаровска
                </caption>
                <thead>
                  <tr>
                    <th>Проект</th>
                    <th>Толщина</th>
                    <th>Объём</th>
                    <th>Вес брутто</th>
                    <th>На заводе</th>
                    <th>С доставкой</th>
                  </tr>
                </thead>
                <tbody>
                  {kitPriceRows.map((row) => (
                    <tr key={row.project}>
                      <td>{row.project}</td>
                      <td>{row.thickness}</td>
                      <td>{row.volume}</td>
                      <td>{row.weight}</td>
                      <td>{row.factory}</td>
                      <td>{row.delivered}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal className="card" delay={100}>
            <h3 style={{ marginBottom: 14 }}>Экономика проекта</h3>
            <dl className="meta-list">
              {economySummary.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="note" style={{ marginTop: 20 }}>
              {investorNote}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-section__inner">
          <div>
            <p className="eyebrow">Обратная связь</p>
            <h2 className="cta-section__title">Обсудим ваш будущий дом</h2>
            <p className="lead" style={{ marginTop: 16 }}>
              Расскажите о своих пожеланиях, выберите интересующий проект и обсудите возможные
              варианты комплектации. Так вы определите следующий шаг и что нужно уточнить дальше.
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
