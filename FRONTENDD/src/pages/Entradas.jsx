import { useState } from 'react'
import AppShell from '../components/AppShell.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import EntryFormModal from '../components/EntryFormModal.jsx'

const INITIAL = [
  { data: '23/03/2026', hora: '14:28', produto: 'Arroz Tipo 1 5kg', qtd: 20, usuario: 'admin', observacao: 'Compra de fornecedor' },
  { data: '23/03/2026', hora: '12:11', produto: 'Sabão em Pó 1kg', qtd: 15, usuario: 'admin', observacao: 'Reposição periódica' },
  { data: '22/03/2026', hora: '09:45', produto: 'Água Mineral 500ml', qtd: 48, usuario: 'admin', observacao: 'Compra em atacado' },
  { data: '21/03/2026', hora: '16:28', produto: 'Óleo de Soja 900ml', qtd: 12, usuario: 'maria', observacao: '—' },
  { data: '20/03/2026', hora: '11:08', produto: 'Shampoo 400ml', qtd: 18, usuario: 'admin', observacao: 'Compra mensal' },
]

export default function Entradas() {
  const [registros, setRegistros] = useState(INITIAL)
  const [modalOpen, setModalOpen] = useState(false)

  const totalHoje = registros
    .filter((r) => r.data === '23/03/2026')
    .reduce((acc, r) => acc + r.qtd, 0)

  function handleSave(data) {
    const [dataParte, horaParte] = data.dataHora.split(' ')
    setRegistros((list) => [
      { data: dataParte || data.dataHora, hora: horaParte || '', produto: data.produto, qtd: data.quantidade, usuario: data.usuario, observacao: data.observacao || '—' },
      ...list,
    ])
    setModalOpen(false)
  }

  return (
    <AppShell>
      <PageHeader breadcrumb="autolog / entradas" title="Entradas">
        <button className="btn-primary" onClick={() => setModalOpen(true)}>
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M12 4v11m0 0-4-4m4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M5 17.5v1A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          Nova Entrada
        </button>
      </PageHeader>

      <div className="panel">
        <div className="panel-head">
          <h2><span className="panel-icon">📥</span> Registro de Entradas</h2>
          <StatusBadge tone="entrada">+{totalHoje} hoje</StatusBadge>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Data / Hora</th>
                <th>Produto</th>
                <th>Quantidade</th>
                <th>Usuário</th>
                <th>Observação</th>
              </tr>
            </thead>
            <tbody>
              {registros.map((r, i) => (
                <tr key={i}>
                  <td className="cell-muted">{r.data} {r.hora}</td>
                  <td className="cell-strong">{r.produto}</td>
                  <td><StatusBadge tone="entrada">+{r.qtd}</StatusBadge></td>
                  <td className="cell-muted">{r.usuario}</td>
                  <td className="cell-muted">{r.observacao}</td>
                </tr>
              ))}
              {registros.length === 0 && (
                <tr><td colSpan={5} className="empty-row">Nenhuma entrada registrada ainda.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <EntryFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} />
    </AppShell>
  )
}
