import { useEffect, useState } from 'react'
import Modal from './Modal.jsx'

const EMPTY = { nome: '', descricao: '' }

export default function CategoryFormModal({ open, onClose, onSave, initialData }) {
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setForm(initialData || EMPTY)
      setError('')
    }
  }, [open, initialData])

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.nome.trim()) {
      setError('Dê um nome para a categoria.')
      return
    }
    onSave?.(form)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initialData ? 'Editar Categoria' : 'Nova Categoria'}
      footer={
        <>
          <button type="button" className="btn-ghost" onClick={onClose}>Cancelar</button>
          <button type="submit" form="category-form" className="btn-primary">
            <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M5 12.5 10 17l9-10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Salvar Categoria
          </button>
        </>
      }
    >
      <form id="category-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field full">
          <label>Nome da Categoria *</label>
          <input
            type="text"
            placeholder="Ex: Alimentos"
            value={form.nome}
            onChange={(e) => update('nome', e.target.value)}
            autoFocus
          />
        </div>

        <div className="form-field full">
          <label>Descrição</label>
          <textarea
            placeholder="Descrição opcional da categoria..."
            value={form.descricao}
            onChange={(e) => update('descricao', e.target.value)}
          />
        </div>

        {error && <p className="form-error">{error}</p>}
      </form>
    </Modal>
  )
}
