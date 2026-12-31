import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { Accordion } from '../components/Accordion'
import { Reveal } from '../components/Reveal'
import { faqCategories, faqs } from '../data/content'
import { Icon } from '../components/Icon'

export function Faq() {
  usePageMeta({
    title: 'Частые вопросы',
    description:
      'Ответы на вопросы об арболитовых панелях, проектах домов, комплектации, доставке, сроках и стоимости строительства дома.',
  })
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
      const textMatch =
        !normalized ||
        item.question.toLowerCase().includes(normalized) ||
        item.answer.toLowerCase().includes(normalized)
      return categoryMatch && textMatch
    })
  }, [query, category])

  const resetFilters = () => {
    setQuery('')
    setCategory('')
  }

  return (
    <Layout>
      <PageHero
        eyebrow="FAQ"
        title="Часто задаваемые вопросы"
        lead="Ответы на вопросы о материале, проектах домов, комплектации, доставке, этапах строительства и начале работы над будущим домом."
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'FAQ' },
        ]}
        meta={faqCategories.map((cat) => cat.label)}
        actions={[
          <Link key="contacts" className="btn btn--lime" to="/contacts">
            Задать свой вопрос
            <Icon name="arrow" size={16} />
          </Link>,
          <Link key="projects" className="btn btn--ghost" to="/projects">
            Смотреть проекты
          </Link>,
        ]}
      />

      <section className="section">
        <SectionHead
          eyebrow="Вопросы и ответы"
          title="Полезная информация"
          aside={
            <p className="lead">
              Воспользуйтесь поиском или выберите тему, чтобы быстрее найти нужный ответ.
              Ответы носят общий информационный характер и не заменяют проектную документацию и
              консультацию.
            </p>
          }
        />
        <div className="faq-layout">
          <aside className="faq-side">
            <div className="search-field">
              <Icon name="search" size={16} />
              <input
                className="input"
                placeholder="Поиск по вопросам…"
                aria-label="Поиск по вопросам"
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
              <button type="button" className="text-link--light text-link" onClick={resetFilters}>
                Сбросить
              </button>
            </div>
            {filtered.length === 0 ? (
              <div className="faq-empty">
                <strong>Ничего не найдено</strong>
                <p className="muted" style={{ marginTop: 10 }}>
                  Попробуйте изменить запрос или выбрать другую тему.
                </p>
              </div>
            ) : (
              <>
                <Accordion items={filtered} allowMultiple idPrefix="faq" />
                <div style={{ marginTop: 20 }}>
                  <p className="tiny muted">
                    Ответы носят общий информационный характер и не заменяют проектную
                    документацию, консультацию проектировщика и условия договора. Если у вас
                    остались вопросы, свяжитесь с нами.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Не нашли ответ"
          title="Остались вопросы?"
          aside={
            <p className="lead">
              Если нужного ответа нет, опишите задачу — мы постараемся помочь и определить
              следующий шаг.
            </p>
          }
        />
        <div className="grid grid--3">
          {[
            {
              kicker: '01 / Материал',
              title: 'Уточнить параметры',
              text: 'Если нужно понять, какие характеристики и документы важны для выбора панелей, начните с обсуждения проекта и источников данных.',
            },
            {
              kicker: '02 / Проект',
              title: 'Сравнить варианты',
              text: 'Если выбирается между несколькими домами, полезно сравнить их по этажности, планировке и условиям участка.',
            },
            {
              kicker: '03 / Следующий шаг',
              title: 'Обсудить задачу',
              text: 'Оставьте заявку с описанием задачи — так вы быстрее перейдёте от общих вопросов к конкретному плану действий.',
            },
          ].map((item, index) => (
            <Reveal as="article" key={item.title} className="card" delay={index * 70}>
              <p className="card__kicker">{item.kicker}</p>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__text">{item.text}</p>
            </Reveal>
          ))}
        </div>
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <Link className="btn btn--lime" to="/contacts">
            Задать вопрос <Icon name="arrow" size={16} />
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
              варианты комплектации.
            </p>
          </div>
          <div className="cta-section__actions">
            <Link className="btn btn--lime" to="/contacts">
              Задать вопрос <Icon name="arrow" size={16} />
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
