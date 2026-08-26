import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

const INITIAL = [
  { tipo: 'critico', mensagem: 'Suco de Laranja 1L está com estoque ZERADO!', sku: 'SUC-001', horario: '14:30' },
  { tipo: 'atencao', mensagem: 'Detergente 500ml abaixo do mínimo (3 / 10)', sku: 'DET-001', horario: '12:00' },
  { tipo: 'atencao', mensagem: 'Feijão Carioca 1kg abaixo do mínimo (8 / 15)', sku: 'FEI-001', horario: '09:15' },
]

export default function Alertas() {
  const navigate = useNavigate()
  const [alertas, setAlertas] = useState(INITIAL)

  function handleRepor(sku) {
    setAlertas((list) => list.filter((a) => a.sku !== sku))
    navigate('/produtos')
  }

  return (
    <AppShell>
      <PageHeader breadcrumb="autolog / alertas" title="Alertas">
        <StatusBadge tone="zerado">{alertas.length} ativos</StatusBadge>
      </PageHeader>

      <div className="panel">
        <div className="panel-head">
          <h2><span className="panel-icon">🔔</span> Central de Alertas</h2>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Mensagem</th>
                <th>Produto</th>
                <th>Horário</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {alertas.map((a) => (
                <tr key={a.sku}>
                  <td>
                    <StatusBadge tone={a.tipo === 'critico' ? 'zerado' : 'critico'}>
                      {a.tipo === 'critico' ? 'Crítico' : 'Atenção'}
                    </StatusBadge>
                  </td>
                  <td className="cell-strong">{a.mensagem}</td>
                  <td className="cell-muted cell-mono">{a.sku}</td>
                  <td className="cell-muted">{a.horario}</td>
                  <td>
                    <button className="btn-primary btn-small" onClick={() => handleRepor(a.sku)}>
                      <svg viewBox="0 0 24 24" fill="none" width="13" height="13"><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
                      Repor
                    </button>
                  </td>
                </tr>
              ))}
              {alertas.length === 0 && (
                <tr><td colSpan={5} className="empty-row">Nenhum alerta ativo no momento. 🎉</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  )
}
