import AppShell from '../components/AppShell.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import './Dashboard.css'

const STATS = [
  { id: 'total', label: 'Total de Produtos', value: 48, tone: 'lime', delta: '+6 este mês' },
  { id: 'categorias', label: 'Categorias Ativas', value: 8, tone: 'blue', delta: '8 catálogos' },
  { id: 'critico', label: 'Estoque Crítico', value: 3, tone: 'red', delta: '3 precisam repor' },
  { id: 'entradas', label: 'Entradas Hoje', value: 12, tone: 'amber', delta: '+3 vs. ontem' },
]

const BAIXO_ESTOQUE = [
  { produto: 'Feijão Carioca 1kg', categoria: 'Alimentos', qtd: 8, pct: 53, tone: 'critico', status: 'Crítico' },
  { produto: 'Detergente 500ml', categoria: 'Limpeza', qtd: 3, pct: 10, tone: 'zerado', status: 'Crítico' },
  { produto: 'Suco de Laranja 1L', categoria: 'Bebidas', qtd: 0, pct: 0, tone: 'zerado', status: 'Zerado' },
]

const MOVIMENTACOES = [
  { produto: 'Arroz Tipo 1 5kg', tipo: 'entrada', qtd: '+20', usuario: 'admin', hora: '14:28' },
  { produto: 'Água Mineral 500ml', tipo: 'saida', qtd: '-6', usuario: 'joao', hora: '13:59' },
  { produto: 'Sabão em Pó 1kg', tipo: 'entrada', qtd: '+15', usuario: 'admin', hora: '12:11' },
  { produto: 'Óleo de Soja 900ml', tipo: 'saida', qtd: '-3', usuario: 'maria', hora: '11:40' },
  { produto: 'Shampoo 400ml', tipo: 'saida', qtd: '-2', usuario: 'joao', hora: '10:05' },
]

const ALERTAS = [
  { titulo: 'Suco de Laranja 1L está com estoque ZERADO!', meta: '14:34 · crítico', tone: 'zerado' },
  { titulo: 'Detergente 500ml abaixo do mínimo (3 / 10)', meta: '13:08 · atenção', tone: 'critico' },
  { titulo: 'Feijão Carioca 1kg abaixo do mínimo (8 / 15)', meta: '09:15 · atenção', tone: 'critico' },
]

const CHART_7D = [
  { dia: 'Seg', entrada: 6, saida: 3 },
  { dia: 'Ter', entrada: 4, saida: 5 },
  { dia: 'Qua', entrada: 8, saida: 4 },
  { dia: 'Qui', entrada: 5, saida: 6 },
  { dia: 'Sex', entrada: 9, saida: 3 },
  { dia: 'Sáb', entrada: 7, saida: 5 },
  { dia: 'Dom', entrada: 6, saida: 4 },
]
const CHART_MAX = 10

export default function Dashboard() {
  const now = new Date()
  const dataFormatada = now.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' })
  const horaFormatada = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

  return (
    <AppShell>
      <PageHeader breadcrumb="autolog / dashboard" title="Dashboard">
        <span className="header-datetime">{dataFormatada} · {horaFormatada}</span>
        <button className="alert-pill">
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M12 3v3M12 3a6 6 0 0 1 6 6v3.5l1.6 3.1a1 1 0 0 1-.9 1.4H5.3a1 1 0 0 1-.9-1.4L6 12.5V9a6 6 0 0 1 6-6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>
          3 alertas
        </button>
      </PageHeader>

      <section className="stats-grid">
        {STATS.map((s) => (
          <div className={`stat-card tone-${s.tone}`} key={s.id}>
            <span className="stat-label">{s.label}</span>
            <span className="stat-value">{s.value}</span>
            <span className="stat-delta">{s.delta}</span>
            <span className="stat-blob" aria-hidden="true" />
          </div>
        ))}
      </section>

      <section className="dash-grid">
        <div className="dash-col-main">
          <div className="panel">
            <div className="panel-head">
              <h2><span className="panel-icon">📦</span> Produtos com Baixo Estoque</h2>
              <StatusBadge tone="zerado">3 críticos</StatusBadge>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Produto</th>
                  <th>Categoria</th>
                  <th>Qtd</th>
                  <th>Barra</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {BAIXO_ESTOQUE.map((row) => (
                  <tr key={row.produto}>
                    <td className="cell-strong">{row.produto}</td>
                    <td><StatusBadge tone="neutro">{row.categoria}</StatusBadge></td>
                    <td className={row.qtd === 0 ? 'cell-danger' : 'cell-warning'}>{row.qtd}</td>
                    <td>
                      <span className="mini-bar">
                        <span className={`mini-bar-fill fill-${row.tone}`} style={{ width: `${row.pct}%` }} />
                      </span>
                    </td>
                    <td><StatusBadge tone={row.tone}>{row.status}</StatusBadge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="panel">
            <div className="panel-head">
              <h2><span className="panel-icon">🕒</span> Últimas Movimentações</h2>
              <StatusBadge tone="neutro">hoje</StatusBadge>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Produto</th>
                  <th>Tipo</th>
                  <th>Qtd</th>
                  <th>Usuário</th>
                  <th>Hora</th>
                </tr>
              </thead>
              <tbody>
                {MOVIMENTACOES.map((row, i) => (
                  <tr key={i}>
                    <td className="cell-strong">{row.produto}</td>
                    <td><StatusBadge tone={row.tipo}>{row.tipo === 'entrada' ? 'Entrada' : 'Saída'}</StatusBadge></td>
                    <td className={row.tipo === 'entrada' ? 'cell-positive' : 'cell-danger'}>{row.qtd}</td>
                    <td className="cell-muted">{row.usuario}</td>
                    <td className="cell-muted">{row.hora}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="dash-col-side">
          <div className="panel">
            <div className="panel-head">
              <h2><span className="panel-icon">🔔</span> Alertas Ativos</h2>
              <StatusBadge tone="zerado">3</StatusBadge>
            </div>
            <ul className="alert-list">
              {ALERTAS.map((a, i) => (
                <li key={i}>
                  <span className={`alert-dot tone-${a.tone}`} />
                  <div>
                    <p className="alert-title">{a.titulo}</p>
                    <p className="alert-meta">{a.meta}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <div className="panel-head">
              <h2><span className="panel-icon">📊</span> Entradas x Saídas (7 dias)</h2>
            </div>
            <div className="chart-legend">
              <span><i className="dot dot-lime" /> Entradas</span>
              <span><i className="dot dot-pink" /> Saídas</span>
            </div>
            <div className="chart-bars">
              {CHART_7D.map((d) => (
                <div className="chart-col" key={d.dia}>
                  <div className="chart-bars-pair">
                    <span className="bar bar-lime" style={{ height: `${(d.entrada / CHART_MAX) * 100}%` }} />
                    <span className="bar bar-pink" style={{ height: `${(d.saida / CHART_MAX) * 100}%` }} />
                  </div>
                  <span className="chart-day">{d.dia}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  )
}
