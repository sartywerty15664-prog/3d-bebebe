import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { Accordion } from '../components/Accordion'
import { faqCategories, faqs } from '../data/content'
import { Icon } from '../components/Icon'

export function Faq() {
  usePageMeta({ title: 'FAQ', description: 'Часто задаваемые вопросы об арболите и строительстве.' })
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>('')

  const counts = useMemo(() => {
    const result: Record<string, number> = {}
    faqCategories.forEach((cat) => {
      result[cat.id] = faqs.filter((item) => item.category === cat.id).length
    })
    return result
  }, [])

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return faqs.filter((item) => {
      const categoryMatch = !category || item.category === category
      const textMatch = !normalized || item.question.toLowerCase().includes(normalized) || item.answer.toLowerCase().includes(normalized)
      return categoryMatch && textMatch
    })
  }, [query, category])

  return (
    <Layout>
      <PageHero
        eyebrow="FAQ"
        title="Часто задаваемые вопросы"
        lead="Ответы на типовые вопросы об арболите, панелях, проектах, наборах, доставке и стройке."
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'FAQ' },
        ]}
        meta={['Арболит', 'Панели', 'Проекты', 'Наборы', 'Доставка', 'Стройка', 'Цена', 'Сотрудничество']}
        footnote={<span className="demo-pill">Демо-контент</span>}
      />

      <section className="section">
        <div className="faq-layout">
          <aside className="faq-side">
            <div className="search-field">
              <Icon name="search" size={16} />
              <input
                className="input"
                placeholder="Поиск по вопросам…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <div className="category-list category-list--side">
              <button
                type="button"
                className="filter-chip"
                aria-pressed={!category}
                onClick={() => setCategory('')}
              >
                Все вопросы <span className="filter-chip__count">{faqs.length}</span>
              </button>
              {faqCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className="filter-chip"
                  aria-pressed={category === cat.id}
                  onClick={() => setCategory(cat.id)}
                >
                  {cat.label} <span className="filter-chip__count">{counts[cat.id]}</span>
                </button>
              ))}
            </div>
          </aside>

          <div>
            <div className="faq-results">
              <span>Найдено вопросов: {filtered.length}</span>
              <button
                type="button"
                className="text-link--light text-link"
                onClick={() => { setQuery(''); setCategory('') }}
              >
                Сбросить
              </button>
            </div>
            {filtered.length === 0 ? (
              <div className="faq-empty">
                <strong>Ничего не найдено</strong>
                <p className="muted" style={{ marginTop: 10 }}>
                  Попробуйте другие слова или выберите другую категорию.
                </p>
              </div>
            ) : (
              <Accordion items={filtered} allowMultiple idPrefix="faq" />
            )}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <SectionHead eyebrow="Обратная связь" title="Не нашли ответа?" />
          <div className="cta-section__actions">
            <Link className="btn btn--lime" to="/contacts">
              Задать вопрос <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}