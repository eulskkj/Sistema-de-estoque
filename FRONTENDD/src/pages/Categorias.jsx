import { useState } from 'react'
import AppShell from '../components/AppShell.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import CategoryFormModal from '../components/CategoryFormModal.jsx'
import './Categorias.css'

const INITIAL_CATEGORIAS = [
  { nome: 'Alimentos', descricao: 'Produtos alimentícios', produtos: 3 },
  { nome: 'Bebidas', descricao: 'Bebidas em geral', produtos: 2 },
  { nome: 'Limpeza', descricao: 'Produtos de limpeza', produtos: 2 },
  { nome: 'Higiene', descricao: 'Cuidados pessoais', produtos: 1 },
]

export default function Categorias() {
  const [categorias, setCategorias] = useState(INITIAL_CATEGORIAS)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  function openNew() {
    setEditing(null)
    setModalOpen(true)
  }

  function openEdit(cat) {
    setEditing(cat)
    setModalOpen(true)
  }

  function handleSave(data) {
    if (editing) {
      setCategorias((list) =>
        list.map((c) => (c.nome === editing.nome ? { ...c, nome: data.nome, descricao: data.descricao } : c))
      )
    } else {
      setCategorias((list) => [...list, { nome: data.nome, descricao: data.descricao, produtos: 0 }])
    }
    setModalOpen(false)
  }

  function handleDelete(nome) {
    setCategorias((list) => list.filter((c) => c.nome !== nome))
  }

  return (
    <AppShell>
      <PageHeader breadcrumb="autolog / categorias" title="Categorias">
        <button className="btn-primary" onClick={openNew}>
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          Nova Categoria
        </button>
      </PageHeader>

      <div className="panel">
        <div className="panel-head">
          <h2><span className="panel-icon">🏷️</span> Categorias Cadastradas</h2>
          <StatusBadge tone="neutro">{categorias.length} categorias</StatusBadge>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Descrição</th>
                <th>Nº Produtos</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {categorias.map((c) => (
                <tr key={c.nome}>
                  <td className="cell-strong">{c.nome}</td>
                  <td className="cell-muted">{c.descricao}</td>
                  <td>
                    <StatusBadge tone="info">
                      {c.produtos} {c.produtos === 1 ? 'produto' : 'produtos'}
                    </StatusBadge>
                  </td>
                  <td>
                    <div className="icon-actions">
                      <button className="icon-btn edit" title="Editar" onClick={() => openEdit(c)}>
                        <svg viewBox="0 0 24 24" fill="none"><path d="M4 20l.9-4.2L15.6 5.1a1.5 1.5 0 0 1 2.1 0l1.2 1.2a1.5 1.5 0 0 1 0 2.1L8.2 19.1 4 20Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
                      </button>
                      <button className="icon-btn delete" title="Excluir" onClick={() => handleDelete(c.nome)}>
                        <svg viewBox="0 0 24 24" fill="none"><path d="M5 7h14M9.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2M7 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h5.4a1.5 1.5 0 0 0 1.5-1.4L17 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {categorias.length === 0 && (
                <tr>
                  <td colSpan={4} className="empty-row">Nenhuma categoria cadastrada ainda.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <CategoryFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        initialData={editing}
      />
    </AppShell>
  )
}
