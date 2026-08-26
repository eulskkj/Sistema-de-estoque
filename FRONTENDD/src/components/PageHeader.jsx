import './PageHeader.css'

export default function PageHeader({ breadcrumb, title, children }) {
  return (
    <header className="page-header">
      <div>
        <p className="page-breadcrumb">{breadcrumb}</p>
        <h1 className="page-title">{title}</h1>
      </div>
      <div className="page-actions">{children}</div>
    </header>
  )
}
