import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { PRODUTOS_MOCK, CATEGORIA_ICONE, classificar, agruparPorCategoria } from '../data/estoqueMock.js'
import './ReportPrint.css'

export default function ReportPrint() {
  const navigate = useNavigate()
  const grupos = agruparPorCategoria(PRODUTOS_MOCK)
  const total = PRODUTOS_MOCK.length
  const emDia = PRODUTOS_MOCK.filter((p) => classificar(p.qtd, p.minimo).tone === 'normal').length
  const zerados = PRODUTOS_MOCK.filter((p) => classificar(p.qtd, p.minimo).tone === 'zerado').length
  const criticos = PRODUTOS_MOCK.filter((p) => classificar(p.qtd, p.minimo).tone === 'critico').length

  const agora = new Date()
  const geradoEm = agora.toLocaleDateString('pt-BR') + ' às ' + agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

  let usuario = 'Administrador'
  try {
    const s = JSON.parse(localStorage.getItem('autolog:session'))
    if (s?.usuario) usuario = s.usuario
  } catch {}

  return (
    <AppShell>
      <PageHeader breadcrumb="autolog / relatorios / imprimir" title="Imprimir Relatório">
        <button className="btn-ghost" onClick={() => navigate('/relatorios')}>
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="m11 5-6.5 7L11 19M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Voltar
        </button>
        <button className="btn-primary" onClick={() => window.print()}>
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M6 9V4h12v5M6 18H4.5A1.5 1.5 0 0 1 3 16.5v-4A1.5 1.5 0 0 1 4.5 11h15a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5H18M6 14h12v6H6v-6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
          Imprimir Agora
        </button>
      </PageHeader>

      <div className="print-toolbar">
        <span className="print-toolbar-info">
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><rect x="4" y="3" width="16" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.5" /></svg>
          A4 · Retrato · <strong>Relatório — Posição de Estoque</strong> · {agora.toLocaleDateString('pt-BR')}
        </span>
        <span className="print-toolbar-actions">
          <button className="btn-ghost btn-small">
            <svg viewBox="0 0 24 24" fill="none" width="13" height="13"><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" /><path d="M19.4 13.5a1.7 1.7 0 0 0 .34 1.87l.06.06a2.06 2.06 0 1 1-2.92 2.92l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V19.6a2.06 2.06 0 1 1-4.12 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2.06 2.06 0 1 1-2.92-2.92l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H4.4a2.06 2.06 0 1 1 0-4.12h.09A1.7 1.7 0 0 0 6.05 6.7a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2.06 2.06 0 1 1 2.92-2.92l.06.06a1.7 1.7 0 0 0 1.87.34H10.6a1.7 1.7 0 0 0 1.03-1.56V.5" stroke="currentColor" strokeWidth="1.2" /></svg>
            Configurar
          </button>
          <button className="btn-primary btn-small" onClick={() => window.print()}>
            <svg viewBox="0 0 24 24" fill="none" width="13" height="13"><path d="M6 9V4h12v5M6 18H4.5A1.5 1.5 0 0 1 3 16.5v-4A1.5 1.5 0 0 1 4.5 11h15a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5H18M6 14h12v6H6v-6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
            Imprimir
          </button>
        </span>
      </div>

      <div className="print-page-wrap">
        <div className="print-page" id="print-area">
          <header className="print-doc-header">
            <div className="print-brand">
              <span className="print-brand-mark">
                <svg viewBox="0 0 24 24" fill="none"><path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M4 8.5 12 13l8-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
              </span>
              <span className="print-brand-name">AutoLog</span>
            </div>
            <div className="print-doc-title">
              <h2>Relatório — Posição de Estoque</h2>
              <p>Gerado em {geradoEm} · por {usuario}</p>
            </div>
          </header>

          <section className="print-stats">
            <div className="print-stat">
              <span className="print-stat-label">Total Produtos</span>
              <span className="print-stat-value lime">{total}</span>
              <span className="print-stat-sub">cadastrados</span>
            </div>
            <div className="print-stat">
              <span className="print-stat-label">Em Dia</span>
              <span className="print-stat-value blue">{emDia}</span>
              <span className="print-stat-sub">acima do mínimo</span>
            </div>
            <div className="print-stat">
              <span className="print-stat-label">Zerados</span>
              <span className="print-stat-value pink">{zerados}</span>
              <span className="print-stat-sub">sem nenhuma unidade</span>
            </div>
            <div className="print-stat">
              <span className="print-stat-label">Críticos</span>
              <span className="print-stat-value amber">{criticos}</span>
              <span className="print-stat-sub">reposição urgente</span>
            </div>
          </section>

          {Object.entries(grupos).map(([categoria, itens]) => (
            <section className="print-group" key={categoria}>
              <div className="print-group-head">
                <span>{CATEGORIA_ICONE[categoria]} {categoria}</span>
                <span>{itens.length} {itens.length === 1 ? 'produto' : 'produtos'}</span>
              </div>
              <table className="print-table">
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Produto</th>
                    <th>Qtd. Atual</th>
                    <th>Mínimo</th>
                    <th>Nível</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {itens.map((p) => {
                    const { tone, status } = classificar(p.qtd, p.minimo)
                    const pct = p.minimo > 0 ? Math.min(100, Math.round((p.qtd / (p.minimo * 2)) * 100)) : 100
                    return (
                      <tr key={p.sku}>
                        <td className="mono">{p.sku}</td>
                        <td className="strong">{p.nome}</td>
                        <td>{p.qtd}</td>
                        <td>{p.minimo}</td>
                        <td>
                          <span className="print-bar">
                            <span className={`print-bar-fill fill-${tone}`} style={{ width: `${pct}%` }} />
                          </span>
                        </td>
                        <td><span className={`print-status status-${tone}`}>{status}</span></td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </section>
          ))}

          <section className="print-signature">
            <p className="print-signature-title">Assinatura e Validação</p>
            <div className="print-signature-grid">
              <div className="print-signature-line">
                <span className="line" />
                <span>Responsável pelo estoque</span>
              </div>
              <div className="print-signature-line">
                <span className="line" />
                <span>Gerente / Aprovação</span>
              </div>
            </div>
          </section>

          <footer className="print-doc-footer">
            <span>AutoLog v2.0 · Sistema de Gestão de Estoque</span>
            <span>Pág. 1/1 · Ref: REL-{agora.getFullYear()}{String(agora.getMonth() + 1).padStart(2, '0')}{String(agora.getDate()).padStart(2, '0')}</span>
          </footer>
        </div>
      </div>
    </AppShell>
  )
}
