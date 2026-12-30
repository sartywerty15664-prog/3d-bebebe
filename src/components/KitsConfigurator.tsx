import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  kitIncluded,
  kitMayNotInclude,
  kitNeeds,
  kitCompareRows,
  kitProcessSteps,
} from '../data/content'

interface KitsConfiguratorProps {}

export function KitsConfigurator() {
  const [area, setArea] = useState('')
  const [floors, setFloors] = useState('')
  const [purpose, setPurpose] = useState('')
  const [access, setAccess] = useState('')

  const summary = useMemo(() => {
    const parts: string[] = []
    if (area) parts.push(`Площадь: ${area}`)
    if (floors) parts.push(`Этажей: ${floors}`)
    if (purpose) parts.push(`Назначение: ${purpose}`)
    if (access) parts.push(`Доступ/логистика: ${access}`)
    return parts.join('; ') || 'Параметры не выбраны'
  }, [area, floors, purpose, access])

  const areaOptions = [
    [' до 100 м²', 'до 100 м²'],
    [' 100–150 м²', '100–150 м²'],
    [' 150–250 м²', '150–250 м²'],
    [' свыше 250 м²', 'свыше 250 м²'],
  ]
  const floorsOptions = [
    [' 1 этаж', '1 этаж'],
    [' 2 этажа', '2 этажа'],
    [' 3 и больше', '3 и больше'],
  ]
  const purposeOptions = [
    [' жилое помещение', 'жилое помещение'],
    [' хозяйственное здание', 'хозяйственное здание'],
    [' смешанное назначение', 'смешанное назначение'],
  ]
  const accessOptions = [
    [' автодорога', 'автодорога'],
    [' ограниченный доступ', 'ограниченный доступ'],
    [' нужно уточнить', 'нужно уточнить'],
  ]

  return (
    <section className="kit-layout section--deep" id="configurator">
      <div className="kit-controls">
        <div className="kit-controls__head">
          <div>
            <p className="eyebrow">01 / Конфигурация</p>
            <h2>Что уточнить до расчёта</h2>
          </div>
          <p className="muted tiny">
            Это не коммерческое предложение и не готовая комплектация.
          </p>
        </div>

        <div className="form-grid">
          <div className="field">
            <label className="field__label">Планируемая площадь</label>
            <select
              className="select"
              value={area}
              onChange={(event) => setArea(event.target.value)}
              aria-required="true"
            >
              <option value="">Не указано</option>
              {areaOptions.map(([label, value]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label className="field__label">Количество этажей</label>
            <select className="select" value={floors} onChange={(event) => setFloors(event.target.value)}>
              <option value="">Не указано</option>
              {floorsOptions.map(([label, value]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label className="field__label">Назначение</label>
            <select className="select" value={purpose} onChange={(event) => setPurpose(event.target.value)}>
              <option value="">Не указано</option>
              {purposeOptions.map(([label, value]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label className="field__label">Доступ к объекту и логистика</label>
            <select className="select" value={access} onChange={(event) => setAccess(event.target.value)}>
              <option value="">Не указано</option>
              {accessOptions.map(([label, value]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="note">
          <svg className="note__icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <path d="M12 8v4M12 16l-2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Состав набора зависит от проекта, условий поставки и логистики. Точная комплектация
          определяется после сбора вводных данных.
        </div>

        <div className="checklist">
          <p className="eyebrow" style={{ marginBottom: 10 }}>Что нужно указать для оценки</p>
          {kitNeeds.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </div>
      </div>

      <aside className="kit-summary">
        <div className="kit-summary__head">
          <h3 style={{ margin: 0 }}>Сводка для расчёта</h3>
        </div>
        <div className="kit-summary__rows">
          <div className="kit-summary__row">
            <dt>Площадь</dt>
            <dd>{area || '—'}</dd>
          </div>
          <div className="kit-summary__row">
            <dt>Этажей</dt>
            <dd>{floors || '—'}</dd>
          </div>
          <div className="kit-summary__row">
            <dt>Назначение</dt>
            <dd>{purpose || '—'}</dd>
          </div>
          <div className="kit-summary__row">
            <dt>Доступ и логистика</dt>
            <dd>{access || '—'}</dd>
          </div>
          <div className="kit-summary__row">
            <dt>Статус</dt>
            <dd>{area && floors && purpose && access ? 'Готово к уточнению' : 'Не все вводные'} </dd>
          </div>
        </div>
        <div className="kit-summary__foot">
          <p className="tiny kit-disclaimer">
            Показан только перечень вводных, которые нужны специалистам для расчёта.
            Стоимость и состав не указаны и не являются офертой.
          </p>
          <Link to={`/contacts?topic=${encodeURIComponent('Конструкторский набор')}&summary=${encodeURIComponent(summary)}`}>
            <button className="btn btn--lime btn--block">
              Запросить расчёт набора
              <svg className="btn__arrow" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13 6l6 6-6 6M13 6v12" />
              </svg>
            </button>
          </Link>
        </div>
      </aside>

      <div className="kit-compare">
        <div className="panel__head">
          <span className="eyebrow">02 / Сравнение возможного состава</span>
          <h3>Что может входить в набор, а что требует уточнения</h3>
        </div>
        <div className="grid grid--2">
          <div className="card">
            <p className="card__kicker">Обычно уточняется как входящее</p>
            <ul className="checklist checklist--paper">
              {kitIncluded.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <p className="card__kicker">Обычно требует подтверждения</p>
            <ul className="checklist">
              {kitMayNotInclude.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <caption>Сравнение по типам элементов (демонстрационная структура)</caption>
            <thead>
              <tr>
                <th>Элемент</th>
                <th>В наборе</th>
                <th>Пояснение</th>
              </tr>
            </thead>
            <tbody>
              {kitCompareRows.map((row, index) => (
                <tr key={index}>
                  <td>{row.item}</td>
                  <td>{row.inKit}</td>
                  <td>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="note" style={{ marginTop: 20 }}>
          {kitProcessSteps.join('; ')}.
        </div>
      </div>
    </section>
  )
}