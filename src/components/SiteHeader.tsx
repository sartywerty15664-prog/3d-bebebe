import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navItems } from '../data/content'
import { Icon } from './Icon'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const query = window.matchMedia('(max-width: 1100px)')
    const onChange = (event: MediaQueryListEvent) => {
      if (!event.matches) setOpen(false)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    wasOpen.current = open
    if (!open) return

    const panel = panelRef.current
    const first = panel?.querySelector<HTMLElement>('a, button')
    first?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== 'Tab' || !panel) return
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null)
      if (focusable.length === 0) return
      const firstElement = focusable[0]
      const lastElement = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('menu-open')
      if (wasOpen.current) toggleRef.current?.focus()
    }
  }, [open])

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Арбалит ДВ — на главную">
          <svg className="brand__mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <path d="M5 29V17l15-9 15 9v12" stroke="currentColor" strokeWidth="1.8" />
            <path d="M5 22h30v13H5z" stroke="currentColor" strokeWidth="1.8" />
            <path d="M14 35v-9h12v9" stroke="currentColor" strokeWidth="1.8" />
            <path d="M3 31h34" stroke="currentColor" strokeWidth="1" opacity="0.55" />
            <path d="M8 26h24" stroke="#b7e34a" strokeWidth="1" opacity="0.8" />
          </svg>
          <span className="brand__text">
            <span className="brand__name">Арбалит ДВ</span>
            <span className="brand__sub">панели · дома · наборы</span>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Основная навигация">
          {navItems.map((item) => (
            <NavLink key={item.href} to={item.href} end={item.href === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-cta">
          <Link className="btn btn--lime btn--sm" to="/contacts">
            Консультация
            <Icon name="arrow" size={14} />
          </Link>
        </div>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-toggle__bars" aria-hidden="true" />
        </button>
      </div>

      <div
        id="mobile-menu"
        className="mobile-nav"
        ref={panelRef}
        hidden={!open}
        role="dialog"
        aria-label="Мобильное меню"
      >
        <div className="container mobile-nav__inner">
          {navItems.map((item) => (
            <NavLink key={item.href} to={item.href} end={item.href === '/'} onClick={() => setOpen(false)}>
              {item.label}
              <Icon name="arrow-up-right" size={18} />
            </NavLink>
          ))}
          <div className="mobile-nav__meta">
            <Link className="btn btn--lime btn--block" to="/contacts" onClick={() => setOpen(false)}>
              Запросить консультацию
            </Link>
            <p className="mobile-nav__note">
              Демонстрационный сайт. Контакты и проекты приведены как пример; фактические данные нужно
              уточнять у компании.
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}