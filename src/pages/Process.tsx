import { Layout } from '../components/Layout'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageHero, SectionHead } from '../components/PageHero'
import { ProcessTimeline } from '../components/ProcessTimeline'
import { Icon } from '../components/Icon'

export function Process() {
  usePageMeta({ title: 'Этапы строительства', description: 'Восемь этапов строительства из арболитовых панелей: от консультации и проекта до доставки, монтажа и итога.' })
  return (
    <Layout>
      <PageHero
        eyebrow="Процесс"
        title="Восемь этапов строительства"
        lead={
          'Интерактивная схема процесса: от консультации и обсуждения проекта до монтажа и ' +
          'сдачи объекта. Каждый этап имеет свои условия и точки уточнения.'
        }
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'Процесс' },
        ]}
        meta={['Консультация', 'Проект', 'Оценка', 'Подготовка', 'Доставка', 'Монтаж', 'Итог']}
        footnote={<span className="demo-pill">Демо-контент</span>}
      />

      <section className="section">
        <SectionHead
          eyebrow="Схема"
          title="Этапы последовательно"
          aside={<p className="lead">Переключайте этапы в списке слева; на мобильном — в горизонтальной полосе.</p>}
        />
        <ProcessTimeline />
      </section>

      <section className="section">
        <SectionHead eyebrow="Примечание" title="Что важно понимать" />
        <p className="lead">
          Последовательность и состав этапов зависят от объекта, проекта и договора. На сайте
          показана общая логика, а не гарантированный график.
        </p>
      </section>
    </Layout>
  )
}