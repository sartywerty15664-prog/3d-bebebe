import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'

interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'article' | 'li' | 'div' | 'section'
  className?: string
  delay?: number
}

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div', ...rest }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!('IntersectionObserver' in window)) {
      element.classList.add('is-in')
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.classList.add('is-in')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.classList.add('is-in')
            observer.unobserve(element)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const style = delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined

  const Component = Tag as ElementType
  return (
    <Component ref={ref} className={`reveal ${className}`.trim()} style={style} {...rest}>
      {children}
    </Component>
  )
}
