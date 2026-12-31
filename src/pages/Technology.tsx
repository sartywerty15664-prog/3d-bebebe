import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ProjectArt } from '../components/ProjectArt'
import { Accordion } from '../components/Accordion'
import { techFaq } from '../data/content'
import { Icon } from '../components/Icon'

export function Technology() {
  usePageMeta({ title: 'Технология', description: 'Что такое арболит, как устроены панели и как проходит монтаж. Общая технология без неподтверждённых числовых характеристик.' })
  return (
    <Layout>
      <PageHero
        eyebrow="Технология"
        title="Арболит: что это и как работает"
        lead={
          'Общая информация о материале, панелях и порядке монтажа. Конкретные характеристики ' +
          'зависят от производителя и проекта — они уточняются отдельно.'
        }
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'Технология' },
        ]}
        meta={['Что такое арболит', 'Состав материала', 'Панели и монтаж', 'Технические уточнения']}
        actions={[
          <Link key="consult" className="btn btn--lime" to="/contacts">
            Обсудить объект
            <Icon name="arrow" size={16} />
          </Link>,
        ]}
        footnote={<span className="demo-pill">Демо-контент</span>}
      />

      <section className="section">
        <SectionHead eyebrow="Что такое арболит" title="Материал" />
        <div className="grid grid--split">
          <div>
            <p className="lead" style={{ marginBottom: 18 }}>
              Арболит — стройматериал, в котором древесный заполнитель связывают цементным вяжущим с
              добавлением воды. Из него изготавливают панели и элементы, которые затем устанавливают
              на объекте.
            </p>
            <ul className="checklist">
              <li>Основной заполнитель — древесная стружка или щепка.</li>
              <li>Вяжущее — цементный раствор.</li>
              <li>Форма и размеры готовятся до установки.</li>
              <li>Состав и пропорции зависят от производителя.</li>
            </ul>
          </div>
          <div className="art-frame art-frame--wide reveal" style={{ '--reveal-delay': '120ms' } as React.CSSProperties} >
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={1} label="Арболитовый материал: пример оформления" />
          </div>
        </div>
      </section>

      <section className="section--tight">
        <SectionHead eyebrow="Состав" title="Из чего состоит арболит" />
        <div className="spec-callout reveal" style={{ '--reveal-delay': '100ms' } as React.CSSProperties} >
          <dt>Древесное заполнение</dt>
          <dd>Стружка, щепка или аналогичный древесный заполнитель — условно 55–75 % объёма.</dd>
          <dt>Цементный вяжущий</dt>
          <dd>Связывает заполнитель в монолит — условно 15–35 % объёма.</dd>
          <dt>Вода</dt>
          <dd>Необходима для схватывания цемента — точная доля зависит от рецептуры.</dd>
          <dt style={{ gridColumn: '1 / -1' }}>Примечание</dt>
          <dd style={{ gridColumn: '1 / -1' }}>
            <p className="tiny muted" style={{ margin: 0 }}>
              Цифры условные и приведены для иллюстрации. Фактические пропорции и свойства смотрите в
              документации производителя.
            </p>
          </dd>
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Производство" title="Как делают панели" />
        <div className="grid grid--3">
          {[
            { title: 'Подготовка заполнителя', text: 'Древесный материал подготавливают к смешиванию.' },
            { title: 'Формование', text: 'Смесь формируют в элементы заданной формы.' },
            { title: 'Твердение', text: 'Элементы набирают прочность в условиях производства.' },
            { title: 'Резка и размер', text: 'Панели приводят к согласованным размерам.' },
            { title: 'Документация', text: 'Сопровождаются технической информацией производителя.' },
            { title: 'Поставка', text: 'Элементы передаются на объект с учётом логистики.' },
          ].map((item, index) => (
            <article key={item.title} className="card reveal" style={{ '--reveal-delay': `${80 + index * 70}ms` } as React.CSSProperties}>
              <div className="card__kicker">{index + 1}</div>
              <h3 className="card__title" style={{ fontSize: '1rem' }}>{item.title}</h3>
              <p className="card__text">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="note" style={{ marginTop: 20 }}>
          Конкретный технологический процесс, параметры твердения и условия выпуска определяются
          производителем. На сайте приведена только общая логика.
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Проверка" title="Где уточнять информацию" />
        <div className="panel panel--pale reveal" style={{ '--reveal-delay': '100ms' } as React.CSSProperties} >
          <div className="panel__body">
            <p className="lead" style={{ marginBottom: 14 }}>
              Любые технические характеристики — прочность, тепло-, звуко-, огнезащитные свойства,
              паропроницаемость и срок службы — нужно уточнять в актуальной документации.
            </p>
            <ul className="checklist">
              <li>Техническая документация и паспорта продукции производителя.</li>
              <li>Протоколы испытаний и подтверждения соответствия.</li>
              <li>Проектные расчёты для конкретного объекта.</li>
              <li>Рекомендации по хранению, монтажу и защите от влаги.</li>
            </ul>
          </div>
          <div className="panel__foot">
            На этом сайте намеренно не приводятся неподтверждённые характеристики материала.
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Применение" title="Как панели используются" />
        <div className="grid grid--split">
          <div>
            <p className="lead" style={{ marginBottom: 16 }}>
              Панели могут применяться для стен, перегородок и других элементов. Способ установки,
              крепёж и последовательность определяются проектом и технологической документацией.
            </p>
            <ul className="checklist">
              <li>Стены и перегородки из готовых панелей.</li>
              <li>Конструктивные элементы по согласованной схеме.</li>
              <li>Сборка после поставки и подготовки объекта.</li>
              <li>Взаимодействие с инженерными и отделочными работами.</li>
            </ul>
          </div>
          <div className="art-frame art-frame--wide reveal" style={{ '--reveal-delay': '120ms' } as React.CSSProperties} >
            <div className="art-frame__grid" />
            <div className="art-frame__corner art-frame__corner--tl" />
            <div className="art-frame__corner art-frame__corner--br" />
            <ProjectArt variant={2} label="Применение панелей: пример оформления" />
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Сборка" title="Предварительная сборка" />
        <div className="grid grid--3">
          {[
            { title: 'Изготовление', text: 'Элементы готовятся до доставки на объект.' },
            { title: 'Поставка', text: 'Логистика зависит от адреса, объёма и условий.' },
            { title: 'Монтаж', text: 'Установка по согласованной последовательности.' },
          ].map((item, index) => (
            <article key={item.title} className="card reveal" style={{ '--reveal-delay': `${100 + index * 80}ms` } as React.CSSProperties}>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__text">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section--tight">
        <SectionHead eyebrow="Технические уточнения" title="Что важно проверить" />
        <div className="grid grid--2">
          {[
            { label: 'Влажность и вентиляция', text: 'Решение зависит от облицовки, утепления и климата; уточняется в проекте.' },
            { label: 'Теплотехнический расчёт', text: 'Толщина панели сама по себе не даёт ответа; нужен расчёт системы.' },
            { label: 'Огневые свойства', text: 'Зависят от состава, толщины и конструкции; нужны документы производителя.' },
            { label: 'Прочность и нагрузки', text: 'Определяются проектом и расчётом, а не общим описанием материала.' },
            { label: 'Хранение на объекте', text: 'Защита от влаги, нагрузки и погодных условий — по рекомендациям поставщика.' },
            { label: 'Зимние работы', text: 'Возможность монтажа зависит от технологии и условий объекта.' },
          ].map((item, index) => (
            <article key={item.label} className="card reveal" style={{ '--reveal-delay': `${90 + index * 60}ms` } as React.CSSProperties}>
              <h3 className="card__title">{item.label}</h3>
              <p className="card__text">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Вопросы" title="Технические вопросы" />
        <Accordion items={techFaq} idPrefix="tech-faq" />
      </section>

      <section className="cta-section">
        <div className="container">
          <SectionHead eyebrow="Обратная связь" title="Обсудить технологию объекта" />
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