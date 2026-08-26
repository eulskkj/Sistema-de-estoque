import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { PRODUTOS_MOCK, classificar } from '../data/estoqueMock.js'
import './ReportCriticos.css'

export default function ReportCriticos() {
  const navigate = useNavigate()

  const problematicos = PRODUTOS_MOCK
    .map((p) => ({ ...p, ...classificar(p.qtd, p.minimo) }))
    .filter((p) => p.tone !== 'normal')

  const zerados = problematicos.filter((p) => p.tone === 'zerado').length
  const criticos = problematicos.filter((p) => p.tone === 'critico').length
  const deficitTotal = problematicos.reduce((acc, p) => acc + Math.max(0, p.minimo - p.qtd), 0)

  const agora = new Date()

  let usuario = 'Administrador'
  try {
    const s = JSON.parse(localStorage.getItem('autolog:session'))
    if (s?.usuario) usuario = s.usuario
  } catch {}

  function exportarCSV() {
    const linhas = [
      ['SKU', 'Produto', 'Categoria', 'Qtd. Atual', 'Mínimo', 'Déficit', 'Status'],
      ...problematicos.map((p) => [p.sku, p.nome, p.categoria, p.qtd, p.minimo, Math.max(0, p.minimo - p.qtd), p.status]),
    ]
    const csv = linhas.map((l) => l.join(';')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `produtos-criticos-${agora.toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <AppShell>
      <PageHeader breadcrumb="autolog / relatorios / produtos criticos" title="Produtos Críticos">
        <button className="btn-ghost" onClick={() => navigate('/relatorios')}>
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="m11 5-6.5 7L11 19M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Voltar
        </button>
        <button className="btn-ghost" onClick={() => window.print()}>
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M6 9V4h12v5M6 18H4.5A1.5 1.5 0 0 1 3 16.5v-4A1.5 1.5 0 0 1 4.5 11h15a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5H18M6 14h12v6H6v-6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
          Imprimir
        </button>
        <button className="btn-primary" onClick={exportarCSV}>
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M12 4v11m0 0-3.5-3.5M12 15l3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><path d="M4.5 17v2A1.5 1.5 0 0 0 6 20.5h12A1.5 1.5 0 0 0 19.5 19v-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          Exportar CSV
        </button>
      </PageHeader>

      <div className="crit-banner">
        <div>
          <p className="crit-banner-eyebrow">Relatório de Urgência</p>
          <h2>Produtos Abaixo do Mínimo</h2>
          <p className="crit-banner-meta">
            <svg viewBox="0 0 24 24" fill="none" width="13" height="13"><rect x="4" y="5" width="16" height="15" rx="1.6" stroke="currentColor" strokeWidth="1.5" /><path d="M4 9.5h16M8 3v3M16 3v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            Gerado em {agora.toLocaleDateString('pt-BR')} às {agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
            <span className="dot-sep" />
            <svg viewBox="0 0 24 24" fill="none" width="13" height="13"><circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" /><path d="M5.5 20c0-3.3 2.9-5.8 6.5-5.8s6.5 2.5 6.5 5.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            {usuario}
          </p>
        </div>
        <div className="crit-banner-badge">
          <span>⚠️</span>
          <div>
            <strong>{problematicos.length}</strong>
            <span>produtos críticos</span>
          </div>
        </div>
      </div>

      <div className="crit-action-box">
        <span className="crit-action-icon">💡</span>
        <div>
          <p className="crit-action-title">Ação recomendada</p>
          <p className="crit-action-desc">
            {problematicos.length} produtos estão com estoque zerado ou abaixo do mínimo configurado. Recomenda-se emitir pedido de
            compra imediatamente para evitar ruptura de estoque. Use o botão "Repor" em cada produto para registrar a entrada assim
            que o material chegar.
          </p>
        </div>
      </div>

      <div className="crit-stats">
        <div className="crit-stat">
          <span className="crit-stat-label">Zerados</span>
          <span className="crit-stat-value pink">{zerados}</span>
          <span className="crit-stat-sub">produtos sem nenhuma unidade</span>
        </div>
        <div className="crit-stat">
          <span className="crit-stat-label">Críticos</span>
          <span className="crit-stat-value amber">{criticos}</span>
          <span className="crit-stat-sub">abaixo do estoque mínimo</span>
        </div>
        <div className="crit-stat">
          <span className="crit-stat-label">Déficit Total</span>
          <span className="crit-stat-value blue">{deficitTotal}</span>
          <span className="crit-stat-sub">unidades abaixo do mínimo</span>
        </div>
      </div>

      <div className="crit-grid">
        {problematicos.map((p) => {
          const pct = p.minimo > 0 ? Math.min(100, Math.round((p.qtd / p.minimo) * 100)) : 0
          const deficit = Math.max(0, p.minimo - p.qtd)
          return (
            <div className={`crit-card tone-${p.tone}`} key={p.sku}>
              <div className="crit-card-head">
                <div>
                  <p className="crit-card-sku">{p.sku}</p>
                  <p className="crit-card-nome">{p.nome}</p>
                  <p className="crit-card-cat">{p.categoria}</p>
                </div>
                <div className="crit-card-qtd">
                  <span>{p.qtd}</span>
                  <small>em estoque</small>
                </div>
              </div>

              <div className="crit-card-bar">
                <span className={`crit-card-bar-fill fill-${p.tone}`} style={{ width: `${pct}%` }} />
              </div>

              <div className="crit-card-mini-stats">
                <div>
                  <span className="mini-label">Mínimo</span>
                  <span className="mini-value">{p.minimo}</span>
                </div>
                <div>
                  <span className="mini-label">Déficit</span>
                  <span className="mini-value danger">-{deficit}</span>
                </div>
                <div>
                  <span className="mini-label">Status</span>
                  <span className={`mini-value tone-text-${p.tone}`}>{p.status}</span>
                </div>
              </div>

              <div className="crit-card-footer">
                <span className={`crit-flag tone-${p.tone}`}>
                  {p.tone === 'zerado' ? '🔴 Reposição urgente' : '⚠️ Estoque crítico'}
                </span>
                <button className="btn-primary btn-small" onClick={() => navigate('/entradas')}>
                  <svg viewBox="0 0 24 24" fill="none" width="13" height="13"><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
                  Repor Estoque
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="panel">
        <div className="panel-head">
          <h2><span className="panel-icon">⚠️</span> Resumo Consolidado</h2>
          <span className="crit-summary-badge">{problematicos.length} itens</span>
        </div>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Produto</th>
                <th>Categoria</th>
                <th>Qtd. Atual</th>
                <th>Mínimo</th>
                <th>Déficit</th>
                <th>Urgência</th>
              </tr>
            </thead>
            <tbody>
              {problematicos.map((p) => (
                <tr key={p.sku}>
                  <td className="cell-muted cell-mono">{p.sku}</td>
                  <td className="cell-strong">{p.nome}</td>
                  <td className="cell-muted">{p.categoria}</td>
                  <td className={p.tone === 'zerado' ? 'cell-danger' : 'cell-warning'}>{p.qtd}</td>
                  <td className="cell-muted">{p.minimo}</td>
                  <td className="cell-danger">-{Math.max(0, p.minimo - p.qtd)}</td>
                  <td>
                    <span className={`crit-flag small tone-${p.tone}`}>
                      {p.tone === 'zerado' ? 'Urgente' : 'Alto'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  )
}
