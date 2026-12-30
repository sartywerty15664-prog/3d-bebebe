import { useCallback, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { submitContactRequest } from '../lib/contact'

interface ContactFormProps {
  initialMessage?: string
}

export function ContactForm({ initialMessage }: ContactFormProps = {}) {
  const [searchParams] = useSearchParams()
  const [values, setValues] = useState({
    name: '',
    phone: '',
    email: '',
    message: initialMessage ?? '',
    consent: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [fieldTouched, setFieldTouched] = useState<Record<string, boolean>>({})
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
    if (!data.message || String(data.message).trim().length < 10) next.message = 'Сообщение слишком короткое.'
    if (!data.consent) next.consent = 'Нужно согласие на обработку данных.'
    return next
  }, [])

  const setField = useCallback((field: string, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (status === 'success') setStatus('idle')
    const nextErrors = { ...errors }
    delete nextErrors[field]
    setErrors(nextErrors)
    setFieldTouched((prev) => ({ ...prev, [field]: true }))
  }, [errors, status])

  const focusFirstError = useCallback(() => {
    if (!formRef.current) return
    const field = Object.keys(errors)[0]
    const element = formRef.current.elements.namedItem(field) as HTMLElement | null
    element?.focus()
  }, [errors])

  const handleSubmit = useCallback(async (event: React.FormEvent) => {
    event.preventDefault()
    if (submittingRef.current) return

    setFieldTouched({ name: true, phone: true, email: true, message: true, consent: true })
    setErrors(validate(values))

    if (Object.keys(errors).length > 0) {
      focusFirstError()
      return
    }

    submittingRef.current = true
    setStatus('submitting')
    try {
      await submitContactRequest({
        name: values.name,
        phone: values.phone,
        email: values.email,
        message: values.message,
        consent: values.consent,
      })
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      submittingRef.current = false
    }
  }, [errors, values, focusFirstError, validate])

  return (
    <form ref={formRef} className="panel panel--pale" onSubmit={handleSubmit} noValidate>
      <h2 style={{ marginBottom: 18 }}>Заявка на консультацию</h2>
      <p className="muted tiny" style={{ marginBottom: 22 }}>
        Это демонстрационная форма. Данные не уходят на сервер: бэкенд не настроен. Интеграция
        подготовлена в{' '}
        <code style={{ color: 'var(--lime)' }}>src/lib/contact.ts</code>.
      </p>

      <div className="form-grid">
        <div className="field">
          <label className="field__label">Имя<span className="field__optional"> (обязательно)</span></label>
          <input
            name="name"
            className="input"
            value={values.name}
            onChange={(event) => setField('name', event.target.value)}
            onBlur={() => setFieldTouched((prev) => ({ ...prev, name: true }))}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? 'error-name' : undefined}
          />
          {errors.name && <p className="field__error" id="error-name">{errors.name}</p>}
        </div>

        <div className="field">
          <label className="field__label">Телефон</label>
          <input
            name="phone"
            type="tel"
            className="input"
            value={values.phone}
            onChange={(event) => setField('phone', event.target.value)}
            onBlur={() => setFieldTouched((prev) => ({ ...prev, phone: true }))}
            aria-invalid={errors.phone ? 'true' : undefined}
            aria-describedby={errors.phone ? 'error-phone' : undefined}
          />
          {errors.phone && <p className="field__error" id="error-phone">{errors.phone}</p>}
        </div>

        <div className="field">
          <label className="field__label">E-mail</label>
          <input
            name="email"
            type="email"
            className="input"
            value={values.email}
            onChange={(event) => setField('email', event.target.value)}
            onBlur={() => setFieldTouched((prev) => ({ ...prev, email: true }))}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'error-email' : undefined}
          />
          {errors.email && <p className="field__error" id="error-email">{errors.email}</p>}
        </div>

        <div className="field field--full">
          <label className="field__label">Сообщение<span className="field__optional"> (обязательно)</span></label>
          <textarea
            name="message"
            className="textarea"
            value={values.message}
            onChange={(event) => setField('message', event.target.value)}
            onBlur={() => setFieldTouched((prev) => ({ ...prev, message: true }))}
            aria-invalid={errors.message ? 'true' : undefined}
            aria-describedby={errors.message ? 'error-message' : undefined}
          />
          {errors.message && <p className="field__error" id="error-message">{errors.message}</p>}
        </div>
      </div>

      <div className="checkbox" style={{ marginTop: 4 }}>
        <input
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={() => setValues((prev) => ({ ...prev, consent: !prev.consent }))}
          required
        />
        <span>
          Я согласен на обработку персональных данных.{' '}
          <a href="/privacy">Политика конфиденциальности</a>
        </span>
        {errors.consent && <p className="field__error" id="error-consent">{errors.consent}</p>}
      </div>

      <button type="submit" className="btn btn--lime btn--block" disabled={submittingRef.current || status === 'success'}>
        {submittingRef.current ? 'Отправляется…' : status === 'success' ? 'Отправить ещё' : 'Отправить заявку'}
        <svg className="btn__arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13 6l6 6-6 6M13 6v12" />
        </svg>
      </button>

      {status === 'success' && (
        <div className="form-status form-status--success" role="status" aria-live="polite">
          Демонстрационная отправка: сообщение не ушло на сервер — бэкенд не настроен. Интеграция
          подготовлена в <code style={{ color: 'var(--lime)' }}>src/lib/contact.ts</code>.
        </div>
      )}
      {status === 'error' && (
        <div className="form-status form-status--error" role="alert" aria-live="polite">
          Не удалось отправить заявку. Повторите попытку или свяжитесь контактным телефоном.
        </div>
      )}
    </form>
  )
}

