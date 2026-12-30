import { useState } from 'react'

export interface AccordionItem {
  id: string
  question: string
  answer: string
}

interface AccordionProps {
  items: AccordionItem[]
  defaultOpenId?: string
  allowMultiple?: boolean
  idPrefix?: string
}

export function Accordion({
  items,
  defaultOpenId,
  allowMultiple = false,
  idPrefix = 'faq',
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenId ? [defaultOpenId] : [])

  const toggle = (id: string) => {
    setOpenIds((current) => {
      if (allowMultiple) {
        return current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
      }
      return current.includes(id) ? [] : [id]
    })
  }

  return (
    <div className="faq-list">
      {items.map((item) => {
        const isOpen = allowMultiple ? openIds.includes(item.id) : openIds.includes(item.id)
        const answerId = `${idPrefix}-${item.id}-answer`
        const questionId = `${idPrefix}-${item.id}-question`
        return (
          <div key={item.id} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
            <h3>
              <button
                type="button"
                className="faq-item__question"
                id={questionId}
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => toggle(item.id)}
              >
                <span>{item.question}</span>
                <span className="faq-item__icon" aria-hidden="true" />
              </button>
            </h3>
            <div
              className="faq-item__answer"
              id={answerId}
              role="region"
              aria-labelledby={questionId}
              aria-hidden={!isOpen}
            >
              <div className="faq-item__answer-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}