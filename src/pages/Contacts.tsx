import { useSearchParams } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero, SectionHead } from '../components/PageHero'
import { ContactForm } from '../components/ContactForm'
import { Icon } from '../components/Icon'

export function Contacts() {
  usePageMeta({ title: 'Контакты', description: 'Контакты компании Арбалит ДВ и форма консультации.' })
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
          'Контактные данные ниже — плейсхолдеры. Подставьте фактические реквизиты перед ' +
          'публикацией сайта.'
        }
        breadcrumbs={[
          { label: 'Главная', href: '/' },
          { label: 'Контакты' },
        ]}
        meta={['Телефон: плейсхолдер', 'E-mail: плейсхолдер', 'Адрес: плейсхолдер']}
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
      </section>

      <section className="section">
        <SectionHead eyebrow="Форма" title="Заявка на консультацию" />
        <div className="grid grid--split">
          <div>
            <p className="lead" style={{ marginBottom: 18 }}>
              Форма работает в демонстрационном режиме: данные не уходят на сервер. Интеграция
              подготовлена в <code style={{ color: 'var(--lime)' }}>src/lib/contact.ts</code>.
            </p>
            <ul className="checklist">
              <li>Поля проверяются на клиенте.</li>
              <li>Сообщение о успешной отправке не маскируется как реальное письмо.</li>
              <li>Повторная отправка защищена от случайного нажатия.</li>
            </ul>
          </div>
          <div>
            <ContactForm initialMessage={prefix} />
          </div>
        </div>
      </section>
    </Layout>
  )
}