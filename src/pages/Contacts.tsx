import { Link, useSearchParams } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ContactForm } from '../components/ContactForm'
import { Icon } from '../components/Icon'
import { contactFields, projects } from '../data/content'

export function Contacts() {
  usePageMeta({
    title: 'Контакты',
    description:
      'Обсудим ваш будущий дом: расскажите о пожеланиях, выберите проект и обсудите варианты комплектации. Форма обращения и контактные данные.',
  })
  const [searchParams] = useSearchParams()
  const topic = searchParams.get('topic') ?? ''
  const summary = searchParams.get('summary') ?? ''
  const projectSlug = searchParams.get('project') ?? ''
  const project = projects.find((item) => item.slug === projectSlug)
  const projectLabel = project?.title ?? projectSlug

  const prefix = [
    projectSlug ? `Проект: ${projectLabel}` : '',
    topic ? `Тема: ${topic}` : '',
    summary,
  ]
    .filter(Boolean)
    .join('\n')

  return (
    <Layout>
      <PageHero
        eyebrow="Контакты"
        title="Обсудим ваш будущий дом"
        lead="Расскажите о своих пожеланиях, выберите интересующий проект и обсудите возможные варианты комплектации."
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'Контакты' },
        ]}
        meta={['Консультация', 'Подбор проекта', 'Комплектация', 'Расчёт']}
        actions={[
          <Link key="form" className="btn btn--lime" to="#form">
            Оставить заявку
            <Icon name="arrow" size={16} />
          </Link>,
          <Link key="projects" className="btn btn--ghost" to="/projects">
            Смотреть проекты
          </Link>,
        ]}
      />

      <section className="section">
        <SectionHead
          eyebrow="Контактные данные"
          title="Как с нами связаться"
          aside={
            <p className="lead">
              Свяжитесь с нами удобным способом или оставьте заявку через форму ниже — она поможет
              обсудить проект и комплектацию.
            </p>
          }
        />
        <div className="contact-info-grid">
          {contactFields.map((field) => (
            <div key={field.id} className="contact-info-card">
              <span className="contact-info-card__label">{field.label}</span>
              <span className="contact-info-card__value contact-info-card__value--empty">
                {field.value}
              </span>
              <span className="contact-info-card__hint">{field.hint}</span>
            </div>
          ))}
        </div>
        {projectSlug ? (
          <div className="note" style={{ marginTop: 24 }}>
            Выбранный проект: <strong>{projectLabel}</strong>. Он будет указан в сообщении формы
            ниже.
          </div>
        ) : null}
      </section>

      <section className="section section--tight">
        <SectionHead
          eyebrow="Начало работы"
          title="Как проходит первое обращение"
          aside={
            <p className="lead">
              Достаточно описать задачу и оставить удобный способ связи — остальные детали
              обсудим вместе.
            </p>
          }
        />
        <div className="grid grid--3">
          {[
            {
              kicker: '01 / Обращение',
              title: 'Опишите задачу',
              text: 'Расскажите о будущем доме, пожеланиях, выбранном проекте или требованиях к планировке и комплектации.',
            },
            {
              kicker: '02 / Обсуждение',
              title: 'Уточним требования',
              text: 'Обсудим этажность, организацию пространства, условия участка и возможный состав строительной комплектации.',
            },
            {
              kicker: '03 / Следующий шаг',
              title: 'Определим направление',
              text: 'Подберём архитектурное решение и обсудим порядок дальнейшей работы, комплектацию и подготовку расчёта.',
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

      <section className="section" id="form">
        <SectionHead
          eyebrow="Обратная связь"
          title="Заявка на консультацию"
          aside={
            <p className="lead">
              Заполните форму, чтобы обсудить строительство дома, выбранный проект и возможные
              варианты комплектации.
            </p>
          }
        />
        <div className="grid grid--split">
          <div>
            <p className="lead" style={{ marginBottom: 18 }}>
              Опишите свои пожелания и укажите удобный способ связи. Чем подробнее информация о
              задаче, тем точнее можно подготовить ответ и предложить следующий шаг.
            </p>
            <ul className="checklist">
              <li>Укажите имя, чтобы мы знали, как к вам обращаться.</li>
              <li>Оставьте телефон или e-mail — достаточно одного способа связи.</li>
              <li>Опишите будущий дом, выбранный проект или интересующую комплектацию.</li>
              <li>Отметьте согласие на обработку персональных данных.</li>
            </ul>
            <div className="note" style={{ marginTop: 24 }}>
              <svg className="note__icon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <path
                  d="M12 8v4M12 16l-2-2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Контактные данные и состав комплектации уточняются в переписке или на консультации.
            </div>
          </div>
          <div>
            <ContactForm initialMessage={prefix} />
          </div>
        </div>
      </section>
    </Layout>
  )
}
