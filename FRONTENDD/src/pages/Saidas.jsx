import { useState } from 'react'
import AppShell from '../components/AppShell.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import ExitFormModal from '../components/ExitFormModal.jsx'

const INITIAL = [
  { data: '23/03/2026', hora: '13:50', produto: 'Água Mineral 500ml', qtd: 6, usuario: 'joao', motivo: 'Venda' },
  { data: '23/03/2026', hora: '11:40', produto: 'Óleo de Soja 900ml', qtd: 3, usuario: 'maria', motivo: 'Transferência' },
  { data: '23/03/2026', hora: '10:05', produto: 'Shampoo 400ml', qtd: 2, usuario: 'joao', motivo: 'Uso interno' },
  { data: '22/03/2026', hora: '15:30', produto: 'Arroz Tipo 1 5kg', qtd: 5, usuario: 'maria', motivo: 'Venda' },
  { data: '22/03/2026', hora: '14:10', produto: 'Feijão Carioca 1kg', qtd: 4, usuario: 'joao', motivo: 'Venda' },
]

export default function Saidas() {
  const [registros, setRegistros] = useState(INITIAL)
  const [modalOpen, setModalOpen] = useState(false)

  const totalHoje = registros
    .filter((r) => r.data === '23/03/2026')
    .reduce((acc, r) => acc + r.qtd, 0)

  function handleSave(data) {
    const [dataParte, horaParte] = data.dataHora.split(' ')
    setRegistros((list) => [
      { data: dataParte || data.dataHora, hora: horaParte || '', produto: data.produto, qtd: data.quantidade, usuario: data.usuario, motivo: data.motivo || '—' },
      ...list,
    ])
    setModalOpen(false)
  }

  return (
    <AppShell>
      <PageHeader breadcrumb="autolog / saidas" title="Saídas">
        <button className="btn-primary-pink" onClick={() => setModalOpen(true)}>
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M12 20V9m0 0 4 4m-4-4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M5 5.5v-1A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          Nova Saída
        </button>
      </PageHeader>

      <div className="panel">
        <div className="panel-head">
          <h2><span className="panel-icon">📤</span> Registro de Saídas</h2>
          <StatusBadge tone="saida">-{totalHoje} hoje</StatusBadge>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Data / Hora</th>
                <th>Produto</th>
                <th>Quantidade</th>
                <th>Usuário</th>
                <th>Motivo</th>
              </tr>
            </thead>
            <tbody>
              {registros.map((r, i) => (
                <tr key={i}>
                  <td className="cell-muted">{r.data} {r.hora}</td>
                  <td className="cell-strong">{r.produto}</td>
                  <td><StatusBadge tone="saida">-{r.qtd}</StatusBadge></td>
                  <td className="cell-muted">{r.usuario}</td>
                  <td className="cell-muted">{r.motivo}</td>
                </tr>
              ))}
              {registros.length === 0 && (
                <tr><td colSpan={5} className="empty-row">Nenhuma saída registrada ainda.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ExitFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} />
    </AppShell>
  )
}
