import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { kitNeeds } from '../data/content'

export function KitsConfigurator() {
  const [area, setArea] = useState('')
  const [floors, setFloors] = useState('')
  const [purpose, setPurpose] = useState('')
  const [access, setAccess] = useState('')

  const summary = useMemo(() => {
    const parts: string[] = []
    if (area) parts.push(`Площадь: ${area}`)
    if (floors) parts.push(`Этажность: ${floors}`)
    if (purpose) parts.push(`Назначение: ${purpose}`)
    if (access) parts.push(`Доступ и разгрузка: ${access}`)
    return parts.join('; ') || 'Параметры не выбраны'
  }, [area, floors, purpose, access])

  const areaOptions = ['до 100 м²', '100–150 м²', '150–250 м²', 'свыше 250 м²']
  const floorsOptions = ['1 этаж', '2 этажа', '3 этажа и больше']
  const purposeOptions = ['жилой дом', 'дом с пристройкой', 'хозяйственное или смешанное назначение']
  const accessOptions = ['свободный подъезд', 'ограниченный доступ', 'нужно уточнить']

  const ready = Boolean(area && floors && purpose && access)

  return (
    <section className="section" id="configurator">
      <div className="kit-layout">
        <div className="kit-controls">
          <div className="kit-controls__head">
            <div>
              <p className="eyebrow">Предварительные параметры</p>
              <h2 style={{ marginTop: 12 }}>Что уточнить для комплектации</h2>
            </div>
            <p className="muted tiny" style={{ maxWidth: 240 }}>
              Выберите ориентировочные параметры, чтобы подготовить описание задачи для обращения.
            </p>
          </div>

          <div className="form-grid">
            <div className="field">
              <label className="field__label" htmlFor="kit-area">
                Планируемая площадь
              </label>
              <select
                id="kit-area"
                className="select"
                value={area}
                onChange={(event) => setArea(event.target.value)}
              >
                <option value="">Не указано</option>
                {areaOptions.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="kit-floors">
                Количество этажей
              </label>
              <select
                id="kit-floors"
                className="select"
                value={floors}
                onChange={(event) => setFloors(event.target.value)}
              >
                <option value="">Не указано</option>
                {floorsOptions.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="kit-purpose">
                Назначение
              </label>
              <select
                id="kit-purpose"
                className="select"
                value={purpose}
                onChange={(event) => setPurpose(event.target.value)}
              >
                <option value="">Не указано</option>
                {purposeOptions.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="kit-access">
                Доступ к объекту
              </label>
              <select
                id="kit-access"
                className="select"
                value={access}
                onChange={(event) => setAccess(event.target.value)}
              >
                <option value="">Не указано</option>
                {accessOptions.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="note">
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
            Состав комплектации определяется выбранным проектом и условиями объекта. Итоговый
            перечень элементов согласуется до начала работ.
          </div>

          <div>
            <p className="eyebrow" style={{ marginBottom: 12 }}>
              Что указать в обращении
            </p>
            <ul className="checklist">
              {kitNeeds.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="kit-summary">
          <div className="kit-summary__head">
            <p className="eyebrow" style={{ marginBottom: 10 }}>
              Сводка
            </p>
            <h3 style={{ margin: 0 }}>Параметры для обсуждения</h3>
          </div>
          <div className="kit-summary__rows">
            <div className="kit-summary__row">
              <dt>Площадь</dt>
              <dd>{area || '—'}</dd>
            </div>
            <div className="kit-summary__row">
              <dt>Этажность</dt>
              <dd>{floors || '—'}</dd>
            </div>
            <div className="kit-summary__row">
              <dt>Назначение</dt>
              <dd>{purpose || '—'}</dd>
            </div>
            <div className="kit-summary__row">
              <dt>Доступ и разгрузка</dt>
              <dd>{access || '—'}</dd>
            </div>
            <div className="kit-summary__row">
              <dt>Готовность</dt>
              <dd>{ready ? 'Параметры выбраны' : 'Выбраны не все параметры'}</dd>
            </div>
          </div>
          <div className="kit-summary__foot">
            <p className="tiny kit-disclaimer">
              Сводка помогает описать задачу. Состав комплектации и стоимость определяются
              индивидуально после уточнения проекта и условий объекта.
            </p>
            <Link
              className="btn btn--lime btn--block"
              to={`/contacts?topic=${encodeURIComponent('Комплектация строительства')}&summary=${encodeURIComponent(summary)}`}
            >
              Обсудить комплектацию
              <svg className="btn__arrow" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13 6l6 6-6 6M13 6v12" />
              </svg>
            </Link>
          </div>
        </aside>
      </div>
    </section>
  )
}
