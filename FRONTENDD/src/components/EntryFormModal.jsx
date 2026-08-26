import { useEffect, useState } from 'react'
import Modal from './Modal.jsx'

function nowLocal() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

function emptyForm() {
  let usuario = 'admin'
  try {
    const s = JSON.parse(localStorage.getItem('autolog:session'))
    if (s?.usuario) usuario = s.usuario
  } catch {}
  return { produto: '', dataHora: nowLocal(), usuario, quantidade: '', observacao: '' }
}

export default function EntryFormModal({ open, onClose, onSave }) {
  const [form, setForm] = useState(emptyForm())
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setForm(emptyForm())
      setError('')
    }
  }, [open])

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.produto.trim() || !form.quantidade) {
      setError('Preencha o nome do produto e a quantidade.')
      return
    }
    onSave?.({ ...form, quantidade: Number(form.quantidade) || 0 })
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Nova Entrada"
      footer={
        <>
          <button type="button" className="btn-ghost" onClick={onClose}>Cancelar</button>
          <button type="submit" form="entry-form" className="btn-primary">
            <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M5 12.5 10 17l9-10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Salvar Entrada
          </button>
        </>
      }
    >
      <form id="entry-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field full">
          <label>Nome do Produto *</label>
          <input
            type="text"
            placeholder="Ex: Feijão Tipo 1 5kg"
            value={form.produto}
            onChange={(e) => update('produto', e.target.value)}
            autoFocus
          />
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label>Data/hora da entrada *</label>
            <input
              type="text"
              value={form.dataHora}
              onChange={(e) => update('dataHora', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label>Usuário *</label>
            <input
              type="text"
              value={form.usuario}
              onChange={(e) => update('usuario', e.target.value)}
            />
          </div>
        </div>

        <div className="form-field">
          <label>Quantidade *</label>
          <input
            type="number"
            min="1"
            placeholder="0"
            value={form.quantidade}
            onChange={(e) => update('quantidade', e.target.value)}
          />
        </div>

        <div className="form-field full">
          <label>Observação</label>
          <textarea
            placeholder="Observação opcional do produto..."
            value={form.observacao}
            onChange={(e) => update('observacao', e.target.value)}
          />
        </div>

        {error && <p className="form-error">{error}</p>}
      </form>
    </Modal>
  )
}
