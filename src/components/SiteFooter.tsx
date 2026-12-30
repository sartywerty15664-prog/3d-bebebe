import { Link } from 'react-router-dom'
import { navItems, quickLinks } from '../data/content'

const year = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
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
            <p>
              Демонстрационный сайт компании. Арболитовые панели, дома по проекту и конструкторские
              наборы показаны как примеры; фактические проекты, состав и условия нужно уточнять.
            </p>
          </div>

          <nav className="footer-col" aria-label="Навигация в футере">
            <h2>Разделы</h2>
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link to={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h2>Контакты</h2>
            <p>
              Телефон: <span className="placeholder">+7 (___) ___-__-__</span>
              <br />
              E-mail: <span className="placeholder">info@example.com</span>
              <br />
              Адрес: <span className="placeholder">г. ______, ул. ______, д. __</span>
              <br />
              Часы: <span className="placeholder">Пн–Пт: __:__–__:__</span>
            </p>
            <p className="tiny" style={{ marginTop: 12 }}>
              Контактные данные — плейсхолдеры. Подставьте фактические перед публикацией.
            </p>
          </div>

          <div className="footer-col">
            <h2>Справка</h2>
            <ul>
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link to={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
            <p className="tiny" style={{ marginTop: 12 }}>
              Проекты и наборы: демонстрационный контент. Технические характеристики и цены намеренно
              не указаны.
            </p>
          </div>
        </div>

        <div className="footer-note">
          <div className="footer-note__inner">
            <span>
              Арбалит ДВ — демонстрационный проект сайта. Компания, проекты и контакты не являются
              реальными, если не указано иное.
            </span>
            <span>© {year} Арбалит ДВ</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Сделано как учебный/демонстрационный реализационный проект.</span>
          <nav aria-label="Юридические ссылки">
            <Link to="/privacy">Политика конфиденциальности</Link>
            <Link to="/contacts">Контакты</Link>
            <Link to="/faq">FAQ</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}