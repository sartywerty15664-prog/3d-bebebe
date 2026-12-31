import { useCallback, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { submitContactRequest } from '../lib/contact'

interface ContactFormProps {
  initialMessage?: string
}

export function ContactForm({ initialMessage = '' }: ContactFormProps) {
  const [values, setValues] = useState({
    name: '',
    phone: '',
    email: '',
    message: initialMessage,
    consent: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [delivered, setDelivered] = useState(false)
  const submittingRef = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)

  const validate = useCallback((data: Record<string, string | boolean>) => {
    const next: Record<string, string> = {}
    const digits = String(data.phone ?? '').replace(/\D/g, '')
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!data.name || String(data.name).trim().length < 2) next.name = 'Укажите имя.'
    if (!data.phone && !data.email) next.phone = 'Укажите телефон или e-mail.'
    if (data.phone && digits.length < 10) next.phone = 'Проверьте номер телефона.'
    if (data.email && !emailRe.test(String(data.email))) next.email = 'Проверьте адрес e-mail.'
    if (!data.message || String(data.message).trim().length < 10)
      next.message = 'Опишите задачу подробнее (не менее 10 символов).'
    if (!data.consent) next.consent = 'Нужно согласие на обработку персональных данных.'
    return next
  }, [])

  const setField = useCallback(
    (field: string, value: string) => {
      setValues((prev) => ({ ...prev, [field]: value }))
      if (status === 'success' || status === 'error') setStatus('idle')
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
      if (status === 'success') setDelivered(false)
    },
    [status],
  )

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault()
      if (submittingRef.current) return

      const nextErrors = validate(values)
      setErrors(nextErrors)

      if (Object.keys(nextErrors).length > 0) {
        const firstField = Object.keys(nextErrors)[0]
        const element = formRef.current?.elements.namedItem(firstField) as HTMLElement | null
        element?.focus()
        return
      }

      submittingRef.current = true
      setStatus('submitting')
      try {
        const result = await submitContactRequest({
          name: values.name,
          phone: values.phone,
          email: values.email,
          message: values.message,
          consent: values.consent,
        })
        setDelivered(result.delivered)
        setStatus('success')
      } catch {
        setStatus('error')
      } finally {
        submittingRef.current = false
      }
    },
    [values, validate],
  )

  const handleConsent = () => {
    setValues((prev) => ({ ...prev, consent: !prev.consent }))
    if (status === 'success' || status === 'error') setStatus('idle')
    setErrors((prev) => {
      const next = { ...prev }
      delete next.consent
      return next
    })
  }

  return (
    <form ref={formRef} className="panel panel--pale" onSubmit={handleSubmit} noValidate>
      <div style={{ padding: 'clamp(22px, 3vw, 32px)' }}>
        <h2 style={{ marginBottom: 12 }}>Оставить заявку</h2>
        <p className="muted tiny" style={{ marginBottom: 22 }}>
          Заполните форму, чтобы обсудить будущий дом, проект и комплектацию. Мы свяжемся с вами по
          указанным контактным данным.
        </p>

        <div className="form-grid">
          <div className="field field--full">
            <label className="field__label" htmlFor="contact-name">
              Имя <span className="field__optional">(обязательно)</span>
            </label>
            <input
              id="contact-name"
              name="name"
              className="input"
              placeholder="Как к вам обращаться"
              value={values.name}
              onChange={(event) => setField('name', event.target.value)}
              aria-invalid={errors.name ? 'true' : undefined}
              aria-describedby={errors.name ? 'error-name' : undefined}
            />
            {errors.name && (
              <p className="field__error" id="error-name">
                {errors.name}
              </p>
            )}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="contact-phone">
              Телефон
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              className="input"
              placeholder="+7 (___) ___-__-__"
              value={values.phone}
              onChange={(event) => setField('phone', event.target.value)}
              aria-invalid={errors.phone ? 'true' : undefined}
              aria-describedby={errors.phone ? 'error-phone' : 'phone-hint'}
            />
            {errors.phone ? (
              <p className="field__error" id="error-phone">
                {errors.phone}
              </p>
            ) : (
              <p className="field__hint" id="phone-hint">
                Достаточно указать телефон или e-mail.
              </p>
            )}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="contact-email">
              E-mail
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              className="input"
              placeholder="name@example.ru"
              value={values.email}
              onChange={(event) => setField('email', event.target.value)}
              aria-invalid={errors.email ? 'true' : undefined}
              aria-describedby={errors.email ? 'error-email' : undefined}
            />
            {errors.email && (
              <p className="field__error" id="error-email">
                {errors.email}
              </p>
            )}
          </div>

          <div className="field field--full">
            <label className="field__label" htmlFor="contact-message">
              Сообщение <span className="field__optional">(обязательно)</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              className="textarea"
              placeholder="Опишите пожелания к будущему дому, выбранный проект или интересующую комплектацию"
              value={values.message}
              onChange={(event) => setField('message', event.target.value)}
              aria-invalid={errors.message ? 'true' : undefined}
              aria-describedby={errors.message ? 'error-message' : undefined}
            />
            {errors.message && (
              <p className="field__error" id="error-message">
                {errors.message}
              </p>
            )}
          </div>
        </div>

        <div className="checkbox" style={{ marginTop: 18 }}>
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={handleConsent}
            aria-invalid={errors.consent ? 'true' : undefined}
            aria-describedby={errors.consent ? 'error-consent' : undefined}
            required
          />
          <span>
            <label htmlFor="contact-consent">
              Я согласен на обработку персональных данных.{' '}
            </label>
            <Link to="/privacy">Политика конфиденциальности</Link>
            {errors.consent && (
              <p className="field__error" id="error-consent" style={{ marginTop: 6 }}>
                {errors.consent}
              </p>
            )}
          </span>
        </div>

        <button
          type="submit"
          className="btn btn--lime btn--block"
          style={{ marginTop: 22 }}
          disabled={status === 'submitting'}
        >
          {status === 'submitting'
            ? 'Отправляется…'
            : status === 'success'
              ? 'Отправить ещё раз'
              : 'Отправить заявку'}
          <svg className="btn__arrow" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M13 6l6 6-6 6M13 6v12" />
          </svg>
        </button>

        {status === 'success' && (
          <div className="form-status form-status--success" role="status" aria-live="polite">
            {delivered
              ? 'Спасибо! Заявка отправлена. Мы свяжемся с вами по указанным контактным данным.'
              : 'Спасибо! Обращение сохранено в этом браузере. Автоматическая отправка с сайта пока не подключена — чтобы мы получили заявку, свяжитесь с нами по контактным данным со страницы контактов.'}
          </div>
        )}
        {status === 'error' && (
          <div className="form-status form-status--error" role="alert" aria-live="polite">
            Не удалось отправить заявку. Попробуйте ещё раз или воспользуйтесь контактными данными
            на странице.
          </div>
        )}
      </div>
    </form>
  )
}
