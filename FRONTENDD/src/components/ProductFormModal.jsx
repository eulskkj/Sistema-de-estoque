import { useEffect, useState } from 'react'
import Modal from './Modal.jsx'

const CATEGORIAS = ['Alimentos', 'Bebidas', 'Limpeza', 'Higiene']

const EMPTY = {
  nome: '',
  categoria: 'Alimentos',
  sku: '',
  quantidade: '',
  minimo: '',
  descricao: '',
}

export default function ProductFormModal({ open, onClose, onSave, initialData }) {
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
    if (!form.nome.trim() || !form.sku.trim()) {
      setError('Preencha ao menos o nome do produto e o código (SKU).')
      return
    }
    onSave?.({
      ...form,
      quantidade: Number(form.quantidade) || 0,
      minimo: Number(form.minimo) || 0,
    })
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initialData ? 'Editar Produto' : 'Novo Produto'}
      footer={
        <>
          <button type="button" className="btn-ghost" onClick={onClose}>Cancelar</button>
          <button type="submit" form="product-form" className="btn-primary">
            <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M5 12.5 10 17l9-10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Salvar Produto
          </button>
        </>
      }
    >
      <form id="product-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field full">
          <label>Nome do Produto *</label>
          <input
            type="text"
            placeholder="Ex: Arroz Tipo 1 5kg"
            value={form.nome}
            onChange={(e) => update('nome', e.target.value)}
            autoFocus
          />
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label>Categoria *</label>
            <select value={form.categoria} onChange={(e) => update('categoria', e.target.value)}>
              {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-field">
            <label>Código (SKU)</label>
            <input
              type="text"
              placeholder="ARR-001"
              value={form.sku}
              onChange={(e) => update('sku', e.target.value.toUpperCase())}
            />
          </div>
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label>Quantidade Inicial</label>
            <input
              type="number"
              min="0"
              placeholder="0"
              value={form.quantidade}
              onChange={(e) => update('quantidade', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label>Estoque Mínimo</label>
            <input
              type="number"
              min="0"
              placeholder="0"
              value={form.minimo}
              onChange={(e) => update('minimo', e.target.value)}
            />
          </div>
        </div>

        <div className="form-field full">
          <label>Descrição</label>
          <textarea
            placeholder="Descrição opcional do produto..."
            value={form.descricao}
            onChange={(e) => update('descricao', e.target.value)}
          />
        </div>

        {error && <p className="form-error">{error}</p>}
      </form>
    </Modal>
  )
}
