import { Link, useSearchParams } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ContactForm } from '../components/ContactForm'
import { Icon } from '../components/Icon'

export function Contacts() {
  usePageMeta({ title: 'Контакты', description: 'Контакты компании Арбалит ДВ и демонстрационная форма заявки. Телефон, e-mail и адрес — плейсхолдеры.' })
  const [searchParams] = useSearchParams()
  const topic = searchParams.get('topic') ?? ''
  const summary = searchParams.get('summary') ?? ''
  const project = searchParams.get('project') ?? ''

  const prefix = [topic, project ? `Проект: ${project}` : '', summary].filter(Boolean).join('\n')

  return (
    <Layout>
      <PageHero
        eyebrow="Контакты"
        title="Связаться с компанией"
        lead={
          'Контактные данные ниже — редактируемые плейсхолдеры. Подставьте фактический телефон, ' +
          'e-mail и адрес перед публикацией.'
        }
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'Контакты' },
        ]}
        meta={['Телефон: плейсхолдер', 'E-mail: плейсхолдер', 'Адрес: плейсхолдер']}
        actions={[
          <Link key="form" className="btn btn--lime" to="#form">
            Заявка на консультацию
            <Icon name="arrow" size={16} />
          </Link>,
        ]}
        footnote={<span className="demo-pill">Демо-контент</span>}
      />

      <section className="section">
        <div className="contact-info-grid">
          <div className="contact-info-card">
            <span className="contact-info-card__label">Телефон</span>
            <span className="contact-info-card__value">+7 (___) ___-__-__</span>
            <span className="contact-info-card__hint">Плейсхолдер. Укажите фактический номер.</span>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-card__label">E-mail</span>
            <span className="contact-info-card__value">info@example.com</span>
            <span className="contact-info-card__hint">Плейсхолдер. Укажите фактический адрес.</span>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-card__label">Адрес</span>
            <span className="contact-info-card__value">г. ______, ул. ______, д. __</span>
            <span className="contact-info-card__hint">Плейсхолдер. Укажите фактический адрес.</span>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-card__label">Часы работы</span>
            <span className="contact-info-card__value">Пн–Пт: __:__–__:__</span>
            <span className="contact-info-card__hint">Плейсхолдер. Укажите фактические часы.</span>
          </div>
        </div>

        <div className="map-placeholder" style={{ marginTop: 24 }}>
          <div className="map-placeholder__pin">
            <Icon name="pin" size={24} />
          </div>
          <div className="map-placeholder__label">
            <strong>Карта</strong>
            Интеграция карты появится после указания адреса. Заглушка вместо реальной карты.
          </div>
        </div>

        <p className="tiny muted" style={{ marginTop: 14 }}>
          Демонстрационный сайт не обозначает контактные данные как проверенные. Не отправляйте
          персональные данные до того, как реальные реквизиты и политика будут введены.
        </p>
      </section>

      <section className="section" id="form">
        <SectionHead
          eyebrow="Форма"
          title="Заявка на консультацию"
          aside={<p className="lead">Поля проверяются на клиенте. Бэкенд не настроен: форма работает в демонстрационном режиме.</p>}
        />
        <div className="grid grid--split">
          <div>
            <p className="lead" style={{ marginBottom: 18 }}>
              Форма собирает имя, телефон или e-mail, сообщение и согласие на обработку данных. Если
              бэкенд не подключён, отправка не имитируется как реальное письмо: пользователь
              видит явное демонстрационное состояние. Интеграция подготовлена в{' '}
              <code style={{ color: 'var(--lime)' }}>src/lib/contact.ts</code>.
            </p>
            <ul className="checklist">
              <li>Поля проверяются на клиенте, а не только по HTML-валидации.</li>
              <li>Сообщение о демонстрационной отправке не маскируется как реальная заявка.</li>
              <li>Повторная отправка защищена от случайного нажатия.</li>
              <li>Для связи с бэкендом достаточно заменить функцию <code>submitContactRequest</code>.</li>
            </ul>
            <div className="note" style={{ marginTop: 24 }}>
              <svg className="note__icon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <path d="M12 8v4M12 16l-2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Не указали телефон или e-mail? Оставьте хотя бы один контакт: иначе нельзя ответить.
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
