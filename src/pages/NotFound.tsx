import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { Icon } from '../components/Icon'

export function NotFound() {
  usePageMeta({ title: 'Страница не найдена', description: 'Запрашиваемая страница не найдена.' })
  return (
    <Layout>
      <section className="not-found">
        <div className="container">
          <div className="not-found__code" aria-hidden="true">
            404
          </div>
          <h1 style={{ marginTop: 24 }}>Страница не найдена</h1>
          <p className="lead" style={{ marginInline: 'auto', marginTop: 16 }}>
            Запрашиваемая страница не существует или была перемещена. Вернитесь на главную или
            откройте каталог проектов.
          </p>
          <div className="hero-actions" style={{ justifyContent: 'center', marginTop: 32 }}>
            <Link className="btn btn--lime" to="/">
              На главную <Icon name="arrow" size={16} />
            </Link>
            <Link className="btn btn--ghost" to="/projects">
              Смотреть проекты <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
