import { useEffect, useRef, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BackgroundAnimation, type BackgroundVariant } from './BackgroundAnimation'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'

const backgrounds: Record<string, BackgroundVariant[]> = {
  '/': ['blueprints', 'light'],
  '/about': ['line'],
  '/technology': ['geometry', 'light'],
  '/projects': ['particles'],
  '/kits': ['blueprints'],
  '/process': ['geometry', 'line'],
  '/contacts': ['light', 'particles'],
  '/faq': ['blueprints'],
  '/privacy': ['line'],
}

function backgroundFor(pathname: string): BackgroundVariant[] {
  if (pathname.startsWith('/projects/')) return ['particles']
  return backgrounds[pathname] ?? ['blueprints']
}

function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div ref={barRef} className="scroll-progress__bar" />
    </div>
  )
}

interface LayoutProps {
  children: ReactNode
  variant?: BackgroundVariant | BackgroundVariant[]
}

export function Layout({ children, variant }: LayoutProps) {
  const { pathname } = useLocation()
  const resolvedVariant = variant ?? backgroundFor(pathname)

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <BackgroundAnimation variant={resolvedVariant} />
      <ScrollProgress />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </>
  )
}

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <ol>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {item.href && index < items.length - 1 ? (
              <Link to={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}