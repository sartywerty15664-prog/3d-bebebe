import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Layout } from '../components/Layout'
import { PageHero } from '../components/PageHero'
import { Icon } from '../components/Icon'

export function NotFound() {
  usePageMeta({ title: 'Страница не найдена', description: 'Страница не найдена.', noindex: true })
  return (
    <Layout>
      <section className="not-found">
        <div className="container">
          <div className="not-found__code" aria-hidden="true">404</div>
          <h1 style={{ marginTop: 24 }}>Страница не найдена</h1>
          <p className="lead" style={{ marginInline: 'auto', marginTop: 16 }}>
            Запрашиваемый адрес не существует или был перемещён.
          </p>
          <div className="hero-actions" style={{ justifyContent: 'center', marginTop: 32 }}>
            <Link className="btn btn--lime" to="/">
              На главную <Icon name="arrow" size={16} />
            </Link>
            <Link className="btn btn--ghost" to="/projects">
              Каталог проектов <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}