import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import './Relatorios.css'

const POSICAO_ESTOQUE = [
  { produto: 'Arroz Tipo 1 5kg', sku: 'ARR-001', categoria: 'Alimentos', qtd: 48, minimo: 20, tone: 'normal', status: 'Normal' },
  { produto: 'Feijão Carioca 1kg', sku: 'FEI-001', categoria: 'Alimentos', qtd: 8, minimo: 15, tone: 'critico', status: 'Crítico' },
  { produto: 'Detergente 500ml', sku: 'DET-001', categoria: 'Limpeza', qtd: 3, minimo: 10, tone: 'zerado', status: 'Crítico' },
  { produto: 'Água Mineral 500ml', sku: 'AGU-001', categoria: 'Bebidas', qtd: 120, minimo: 30, tone: 'normal', status: 'Normal' },
  { produto: 'Sabão em Pó 1kg', sku: 'SAB-001', categoria: 'Limpeza', qtd: 22, minimo: 8, tone: 'normal', status: 'Normal' },
  { produto: 'Shampoo 400ml', sku: 'SHA-001', categoria: 'Higiene', qtd: 4, minimo: 10, tone: 'zerado', status: 'Crítico' },
  { produto: 'Óleo de Soja 900ml', sku: 'OLE-001', categoria: 'Alimentos', qtd: 35, minimo: 15, tone: 'normal', status: 'Normal' },
  { produto: 'Suco de Laranja 1L', sku: 'SUC-001', categoria: 'Bebidas', qtd: 0, minimo: 12, tone: 'zerado', status: 'Zerado' },
]

const REPORTS = [
  {
    id: 'posicao',
    tone: 'lime',
    title: 'Posição de Estoque',
    subtitle: 'Saldo atual por produto e categoria',
    primary: true,
    to: '/relatorios/posicao',
    icon: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M4 7.5 12 12l8-4.5M12 12v9" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
    ),
  },
  {
    id: 'movimentacoes',
    tone: 'blue',
    title: 'Movimentações',
    subtitle: 'Entradas e saídas do período',
    to: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M4 8.5a7.5 7.5 0 0 1 12.6-4.2M20 4v4.5h-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><path d="M20 15.5a7.5 7.5 0 0 1-12.6 4.2M4 20v-4.5h4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    ),
  },
  {
    id: 'criticos',
    tone: 'amber',
    title: 'Produtos Críticos',
    subtitle: 'Abaixo do estoque mínimo',
    to: '/relatorios/criticos',
    icon: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5 21.5 20h-19L12 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M12 10v4.2M12 17h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
    ),
  },
]

export default function Relatorios() {
  const navigate = useNavigate()
  const hoje = new Date().toLocaleDateString('pt-BR')

  function gerarRelatorio(report) {
    if (report.to) {
      navigate(report.to)
      return
    }
    window.alert(`Gerando relatório: ${report.title}\n(conecte aqui a exportação real quando tiver o backend)`)
  }

  return (
    <AppShell>
      <PageHeader breadcrumb="autolog / relatorios" title="Relatórios">
        <button className="btn-ghost" onClick={() => navigate('/relatorios/imprimir')}>
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M6 9V4h12v5M6 18H4.5A1.5 1.5 0 0 1 3 16.5v-4A1.5 1.5 0 0 1 4.5 11h15a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5H18M6 14h12v6H6v-6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
          Imprimir
        </button>
      </PageHeader>

      <section className="reports-grid">
        {REPORTS.map((r) => (
          <div className={`report-card tone-${r.tone}`} key={r.id}>
            <span className="report-icon">{r.icon}</span>
            <h3>{r.title}</h3>
            <p>{r.subtitle}</p>
            <button
              className={r.primary ? 'btn-primary' : 'btn-ghost'}
              onClick={() => gerarRelatorio(r)}
            >
              Gerar Relatório
            </button>
          </div>
        ))}
      </section>

      <div className="panel">
        <div className="panel-head">
          <h2><span className="panel-icon">📦</span> Posição de Estoque — {hoje}</h2>
          <StatusBadge tone="neutro">{POSICAO_ESTOQUE.length} produtos</StatusBadge>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Produto</th>
                <th>SKU</th>
                <th>Categoria</th>
                <th>Qtd. Atual</th>
                <th>Mínimo</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {POSICAO_ESTOQUE.map((p) => (
                <tr key={p.sku}>
                  <td className="cell-strong">{p.produto}</td>
                  <td className="cell-muted cell-mono">{p.sku}</td>
                  <td className="cell-muted">{p.categoria}</td>
                  <td className={p.tone === 'normal' ? 'cell-positive' : p.tone === 'zerado' ? 'cell-danger' : 'cell-warning'}>{p.qtd}</td>
                  <td className="cell-muted">{p.minimo}</td>
                  <td><StatusBadge tone={p.tone}>{p.status}</StatusBadge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  )
}
