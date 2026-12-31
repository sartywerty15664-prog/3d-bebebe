import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ProjectArt } from '../components/ProjectArt'
import { KitsConfigurator } from '../components/KitsConfigurator'
import { kitIncluded, kitMayNotInclude, kitNeeds, kitProcessSteps, kitCompareRows } from '../data/content'
import { Icon } from '../components/Icon'

export function Kits() {
  usePageMeta({ title: 'Конструкторские наборы', description: 'Варианты комплектации домов из арболитовых панелей: что входит, что требует уточнения и как запросить расчёт. Цены не указаны.' })
  return (
    <Layout>
      <PageHero
        eyebrow="Конструкторские наборы"
        title="Набор: что уточнить до расчёта"
        lead={
          'Конструкторский набор — это комплектация элементов под конкретную задачу. Состав не ' +
          'универсален и зависит от проекта, объёма и условий поставки.'
        }
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'Наборы' },
        ]}
        meta={['Наборы', 'Комплектация', 'Расчёт', 'Доставка']}
        actions={[
          <Link key="config" className="btn btn--lime" to="#configurator">
            Настройка
            <Icon name="arrow" size={16} />
          </Link>,
          <Link key="consult" className="btn btn--ghost" to="/contacts">
            Консультация
          </Link>,
        ]}
        footnote={<span className="demo-pill">Демо-контент</span>}
      />

      <section className="section">
        <SectionHead eyebrow="Что такое набор" title="Определение" />
        <div className="grid grid--split">
          <div>
            <p className="lead" style={{ marginBottom: 18 }}>
              Набор — это не готовый «коробок» со стандартным содержимым. Комплектация зависит от
              проекта, задачи, логистики и условий объекта. То, что входит в набор, а что остаётся за
              его рамками, нужно согласовывать отдельно.
            </p>
            <ul className="checklist">
              <li>Состав определяется по вводным данным.</li>
              <li>Стоимость рассчитывается индивидуально.</li>
              <li>Цены и сроки на сайте не указаны.</li>
            </ul>
          </div>
          <div className="art-frame art-frame--wide reveal" style={{ '--reveal-delay': '120ms' } as React.CSSProperties} >
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={3} label="Комплектация набора: пример оформления" />
          </div>
        </div>
      </section>

      <section className="section--tight">
        <SectionHead eyebrow="Что может входить" title="Возможный состав" />
        <div className="grid grid--2">
          <div className="card">
            <p className="card__kicker">Обычно уточняется как входящее</p>
            <ul className="checklist checklist--paper">
              {kitIncluded.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <p className="card__kicker">Обычно требует подтверждения</p>
            <ul className="checklist">
              {kitMayNotInclude.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="note" style={{ marginTop: 20 }}>
          <svg className="note__icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <path d="M12 8v4M12 16l-2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Состав набора не является прайс-листом. Конкретный список панелей и элементов
          формируется под проект и условия поставки; цены и сроки на этом сайте не указаны.
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Как выбирать" title="Процесс выбора" />
        <ul className="checklist">
          {kitProcessSteps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <SectionHead eyebrow="Что нужно для расчёта" title="Вводные данные" />
        <ul className="checklist">
          {kitNeeds.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <KitsConfigurator />

      <section className="section">
        <SectionHead
          eyebrow="Сравнение"
          title="Сравнение возможного состава"
          aside={<p className="lead">Демонстрационная структура: что обычно уточняется и на что влияет.</p>}
        />
        <div className="table-wrap">
          <table className="data-table">
            <caption>Сравнение по типам элементов (демонстрационная структура)</caption>
            <thead>
              <tr>
                <th>Элемент</th>
                <th>В наборе</th>
                <th>Пояснение</th>
              </tr>
            </thead>
            <tbody>
              {kitCompareRows.map((row, index) => (
                <tr key={index}>
                  <td>{row.item}</td>
                  <td>{row.inKit}</td>
                  <td>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <SectionHead eyebrow="Обратная связь" title="Запросить расчёт набора" />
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