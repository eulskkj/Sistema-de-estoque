import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { PRODUTOS_MOCK, CATEGORIA_ICONE, classificar, agruparPorCategoria } from '../data/estoqueMock.js'
import './ReportPosicao.css'

export default function ReportPosicao() {
  const navigate = useNavigate()
  const grupos = agruparPorCategoria(PRODUTOS_MOCK)
  const categorias = Object.keys(grupos)

  const totalEstoque = PRODUTOS_MOCK.reduce((acc, p) => acc + p.qtd, 0)
  const normais = PRODUTOS_MOCK.filter((p) => classificar(p.qtd, p.minimo).tone === 'normal').length
  const criticos = PRODUTOS_MOCK.filter((p) => classificar(p.qtd, p.minimo).tone === 'critico').length
  const zerados = PRODUTOS_MOCK.filter((p) => classificar(p.qtd, p.minimo).tone === 'zerado').length

  const agora = new Date()
  let usuario = 'Administrador'
  try {
    const s = JSON.parse(localStorage.getItem('autolog:session'))
    if (s?.usuario) usuario = s.usuario
  } catch {}

  function exportarCSV() {
    const linhas = [
      ['SKU', 'Produto', 'Categoria', 'Qtd. Atual', 'Mínimo', 'Nível %', 'Status'],
      ...PRODUTOS_MOCK.map((p) => {
        const { status } = classificar(p.qtd, p.minimo)
        const pct = p.minimo > 0 ? Math.min(100, Math.round((p.qtd / (p.minimo * 2)) * 100)) : 100
        return [p.sku, p.nome, p.categoria, p.qtd, p.minimo, `${pct}%`, status]
      }),
    ]
    const csv = linhas.map((l) => l.join(';')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `posicao-estoque-${agora.toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <AppShell>
      <PageHeader breadcrumb="autolog / relatorios / posicao atual" title="Posição de Estoque">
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

      <div className="pos-banner">
        <p className="pos-banner-eyebrow">Relatório Gerencial</p>
        <h2>Posição Atual de Estoque</h2>
        <p className="pos-banner-meta">
          <svg viewBox="0 0 24 24" fill="none" width="13" height="13"><rect x="4" y="5" width="16" height="15" rx="1.6" stroke="currentColor" strokeWidth="1.5" /><path d="M4 9.5h16M8 3v3M16 3v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          Gerado em {agora.toLocaleDateString('pt-BR')} às {agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
          <span className="dot-sep" />
          <svg viewBox="0 0 24 24" fill="none" width="13" height="13"><circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" /><path d="M5.5 20c0-3.3 2.9-5.8 6.5-5.8s6.5 2.5 6.5 5.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          {usuario}
          <span className="dot-sep" />
          {PRODUTOS_MOCK.length} produtos · {categorias.length} categorias
        </p>
      </div>

      <section className="pos-stats">
        <div className="pos-stat tone-lime">
          <span className="pos-stat-label">Total em Estoque</span>
          <span className="pos-stat-value">{totalEstoque}</span>
          <span className="pos-stat-sub">unidades cadastradas</span>
        </div>
        <div className="pos-stat tone-blue">
          <span className="pos-stat-label">Produtos Normais</span>
          <span className="pos-stat-value">{normais}</span>
          <span className="pos-stat-sub">acima do mínimo</span>
        </div>
        <div className="pos-stat tone-amber">
          <span className="pos-stat-label">Críticos</span>
          <span className="pos-stat-value">{criticos}</span>
          <span className="pos-stat-sub">próximo do mínimo</span>
        </div>
        <div className="pos-stat tone-pink">
          <span className="pos-stat-label">Zerados</span>
          <span className="pos-stat-value">{zerados}</span>
          <span className="pos-stat-sub">reposição urgente</span>
        </div>
      </section>

      <div className="panel">
        <div className="panel-head">
          <h2><span className="panel-icon">📦</span> Estoque por Produto e Categoria</h2>
          <StatusBadge tone="neutro">{agora.toLocaleDateString('pt-BR')}</StatusBadge>
        </div>

        {categorias.map((categoria) => (
          <div className="pos-group" key={categoria}>
            <div className="pos-group-head">
              <span>{CATEGORIA_ICONE[categoria]} {categoria}</span>
              <span>{grupos[categoria].length} {grupos[categoria].length === 1 ? 'produto' : 'produtos'}</span>
            </div>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Produto</th>
                    <th>Qtd. Atual</th>
                    <th>Mín.</th>
                    <th>Nível</th>
                    <th>%</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {grupos[categoria].map((p) => {
                    const { tone, status } = classificar(p.qtd, p.minimo)
                    const pct = p.minimo > 0 ? Math.min(100, Math.round((p.qtd / (p.minimo * 2)) * 100)) : 100
                    return (
                      <tr key={p.sku}>
                        <td className="cell-muted cell-mono">{p.sku}</td>
                        <td className="cell-strong">{p.nome}</td>
                        <td className={tone === 'normal' ? 'cell-positive' : tone === 'zerado' ? 'cell-danger' : 'cell-warning'}>{p.qtd}</td>
                        <td className="cell-muted">{p.minimo}</td>
                        <td>
                          <span className="mini-bar">
                            <span className={`mini-bar-fill fill-${tone}`} style={{ width: `${pct}%` }} />
                          </span>
                        </td>
                        <td className="cell-muted">{pct}%</td>
                        <td><StatusBadge tone={tone}>{status}</StatusBadge></td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  )
}
