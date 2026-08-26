import AppShell from '../components/AppShell.jsx'
import PageHeader from '../components/PageHeader.jsx'

export default function EmBreve({ title }) {
  return (
    <AppShell>
      <PageHeader breadcrumb={`autolog / ${title.toLowerCase()}`} title={title} />
      <div className="panel">
        <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.7 }}>
          Essa tela ainda não foi desenhada no Figma. Manda o print de <strong>{title}</strong> que eu monto igualzinho. 🚀
        </p>
      </div>
    </AppShell>
  )
}
