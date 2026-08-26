import { NavLink, useNavigate } from 'react-router-dom'
import './Sidebar.css'

const ICONS = {
  dashboard: (
    <svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6"/></svg>
  ),
  produtos: (
    <svg viewBox="0 0 24 24" fill="none"><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M4 7.5 12 12l8-4.5M12 12v9" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>
  ),
  categorias: (
    <svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="4.2" rx="1.2" stroke="currentColor" strokeWidth="1.6"/><rect x="3.5" y="14.8" width="17" height="4.2" rx="1.2" stroke="currentColor" strokeWidth="1.6"/></svg>
  ),
  entradas: (
    <svg viewBox="0 0 24 24" fill="none"><path d="M12 4v11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><path d="m7.5 11 4.5 4.5 4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M4.5 19.5h15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
  ),
  saidas: (
    <svg viewBox="0 0 24 24" fill="none"><path d="M12 20V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><path d="m7.5 13 4.5-4.5 4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M4.5 4.5h15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
  ),
  alertas: (
    <svg viewBox="0 0 24 24" fill="none"><path d="M12 3v3M12 3a6 6 0 0 1 6 6v3.5l1.6 3.1a1 1 0 0 1-.9 1.4H5.3a1 1 0 0 1-.9-1.4L6 12.5V9a6 6 0 0 1 6-6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M9.5 19a2.5 2.5 0 0 0 5 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
  ),
  relatorios: (
    <svg viewBox="0 0 24 24" fill="none"><path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M9 13h6M9 16.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
  ),
  usuarios: (
    <svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.6"/><path d="M3.5 20c0-3.2 2.5-5.5 5.5-5.5s5.5 2.3 5.5 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><path d="M15.5 8.2a2.6 2.6 0 1 1 1.3 4.9M18 14.6c1.9.5 3.3 2.1 3.5 4.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
  ),
  logout: (
    <svg viewBox="0 0 24 24" fill="none"><path d="M9 4.5H6a1.5 1.5 0 0 0-1.5 1.5v12A1.5 1.5 0 0 0 6 19.5h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><path d="M14.5 8 18.5 12l-4 4M18.5 12H9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
}

const NAV_SECTIONS = [
  {
    label: 'Principal',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
      { to: '/produtos', label: 'Produtos', icon: 'produtos' },
      { to: '/categorias', label: 'Categorias', icon: 'categorias' },
    ],
  },
  {
    label: 'Movimentação',
    items: [
      { to: '/entradas', label: 'Entradas', icon: 'entradas' },
      { to: '/saidas', label: 'Saídas', icon: 'saidas' },
      { to: '/alertas', label: 'Alertas', icon: 'alertas', badge: 3 },
    ],
  },
  {
    label: 'Análise',
    items: [
      { to: '/relatorios', label: 'Relatórios', icon: 'relatorios' },
      { to: '/usuarios', label: 'Usuários', icon: 'usuarios' },
    ],
  },
]

export default function Sidebar() {
  const navigate = useNavigate()
  let session = null
  try {
    session = JSON.parse(localStorage.getItem('autolog:session'))
  } catch {
    session = null
  }

  function handleLogout() {
    localStorage.removeItem('autolog:session')
    navigate('/login/funcionario')
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M4 8.5 12 13l8-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M12 13v7" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </div>
        <div>
          <p className="brand-name">AutoLog</p>
          <p className="brand-tagline">v0.1 · estoque</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV_SECTIONS.map((section) => (
          <div className="nav-section" key={section.label}>
            <p className="nav-section-label">{section.label}</p>
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              >
                <span className="nav-icon">{ICONS[item.icon]}</span>
                <span className="nav-label">{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <button className="sidebar-user" onClick={handleLogout} title="Sair">
        <span className="user-avatar">{(session?.usuario?.[0] || 'A').toUpperCase()}</span>
        <span className="user-info">
          <span className="user-name">
            {session?.role === 'administrador' ? 'Administrador' : session?.usuario || 'Administrador'}
          </span>
          <span className="user-role">{session?.usuario || 'admin'}</span>
        </span>
        <span className="user-logout">{ICONS.logout}</span>
      </button>
    </aside>
  )
}
