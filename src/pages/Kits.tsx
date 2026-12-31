import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ProjectArt } from '../components/ProjectArt'
import { KitsConfigurator } from '../components/KitsConfigurator'
import {
  kitBlocks,
  kitIncluded,
  kitMayNotInclude,
  kitProcessSteps,
  kitTableRows,
} from '../data/content'
import { Icon } from '../components/Icon'

export function Kits() {
  usePageMeta({
    title: 'Комплектация строительства',
    description:
      'Комплектация строительства дома из арболитовых панелей: арболитовые панели, дополнительные элементы, крепёж, организация доставки и разгрузки. Состав комплектации и таблица элементов.',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="Комплектации"
        title="Комплектация строительства"
        lead="Комплектация подбирается с учётом выбранного проекта и необходимых строительных элементов. Состав комплекта необходимо согласовать до начала реализации проекта."
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'Комплектации' },
        ]}
        meta={['Арболитовые панели', 'Дополнительные элементы', 'Крепёж', 'Доставка и разгрузка']}
        actions={[
          <Link key="consult" className="btn btn--lime" to="/contacts">
            Обсудить комплектацию
            <Icon name="arrow" size={16} />
          </Link>,
          <Link key="config" className="btn btn--ghost" to="#configurator">
            Подобрать параметры
          </Link>,
        ]}
      />

      <section className="section">
        <SectionHead
          eyebrow="Состав"
          title="Из чего складывается комплектация"
          aside={
            <p className="lead">
              Комплектация объединяет элементы, необходимые для реализации выбранного проекта, а
              также организацию доставки и разгрузки материалов.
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
            <p className="card__kicker">06 / Согласование</p>
            <h3 className="card__title">Состав до начала работ</h3>
            <p className="card__text">
              Перечень элементов, условия поставки и порядок разгрузки согласуются до начала
              реализации проекта.
            </p>
            <Link className="card__link text-link" to="/contacts">
              Обсудить состав <Icon name="arrow" size={14} />
            </Link>
          </article>
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Таблица состава"
          title="Строительная комплектация"
          aside={
            <p className="lead">
              Таблица показывает основные разделы комплектации и порядок их согласования. Итоговый
              состав зависит от выбранного проекта.
            </p>
          }
        />
        <div className="table-wrap">
          <table className="data-table">
            <caption>
              Состав комплектации определяется выбранным проектом и согласуется до начала
              реализации
            </caption>
            <thead>
              <tr>
                <th>Раздел</th>
                <th>Состав</th>
                <th>Назначение</th>
                <th>Порядок согласования</th>
              </tr>
            </thead>
            <tbody>
              {kitTableRows.map((row) => (
                <tr key={row.section}>
                  <td>{row.section}</td>
                  <td>{row.composition}</td>
                  <td>{row.purpose}</td>
                  <td>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <SectionHead
          eyebrow="Границы комплектации"
          title="Что входит и что согласуется отдельно"
          aside={
            <p className="lead">
              Состав комплектации не является универсальным: перечень элементов и дополнительных
              работ обсуждается для каждого проекта.
            </p>
          }
        />
        <div className="grid grid--2">
          <div className="card">
            <p className="card__kicker">Может входить в комплектацию</p>
            <ul className="checklist checklist--paper">
              {kitIncluded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <p className="card__kicker">Согласуется отдельно</p>
            <ul className="checklist">
              {kitMayNotInclude.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Порядок работы"
          title="Как согласуется комплектация"
          aside={
            <p className="lead">
              Последовательность помогает определить состав элементов и условия поставки до начала
              реализации проекта.
            </p>
          }
        />
        <div className="grid grid--split">
          <div
            className="art-frame art-frame--wide reveal"
            style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
          >
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={3} label="Комплектация строительства дома из арболитовых панелей" />
          </div>
          <div>
            <ol className="sequence-list">
              {kitProcessSteps.map((step, index) => (
                <li
                  key={step}
                  className="sequence-list__item reveal"
                  style={{ '--reveal-delay': `${60 + index * 60}ms` } as React.CSSProperties}
                >
                  <span className="sequence-list__num">0{index + 1}</span>
                  <div>
                    <strong>{step}</strong>
                  </div>
                </li>
              ))}
            </ol>
            <div className="note" style={{ marginTop: 22 }}>
              Для подбора комплектации подготовьте описание объекта, выбранный проект или требования
              к дому, а также информацию об условиях доступа к площадке.
            </div>
          </div>
        </div>
      </section>

      <KitsConfigurator />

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
