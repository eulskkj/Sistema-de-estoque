import { useEffect, useState } from 'react'
import Modal from './Modal.jsx'

const EMPTY = { nome: '', email: '', senha: '', confirmarSenha: '', perfil: 'administrador' }

export default function UserFormModal({ open, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setForm(EMPTY)
      setError('')
    }
  }, [open])

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.nome.trim() || !form.email.trim() || !form.senha || !form.confirmarSenha) {
      setError('Preencha todos os campos obrigatórios.')
      return
    }
    if (form.senha.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.')
      return
    }
    if (form.senha !== form.confirmarSenha) {
      setError('As senhas não coincidem.')
      return
    }
    onSave?.(form)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Novo Usuário"
      footer={
        <>
          <button type="button" className="btn-ghost" onClick={onClose}>Cancelar</button>
          <button type="submit" form="user-form" className="btn-primary">
            <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M5 12.5 10 17l9-10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Salvar usuário
          </button>
        </>
      }
    >
      <form id="user-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field full">
          <label>Nome do usuário *</label>
          <input
            type="text"
            placeholder="Ex: Elisa"
            value={form.nome}
            onChange={(e) => update('nome', e.target.value)}
            autoFocus
          />
        </div>

        <div className="form-field full">
          <label>Email *</label>
          <input
            type="email"
            placeholder="usuario@empresa.com"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
          />
        </div>

        <div className="form-field full">
          <label>Senha *</label>
          <input
            type="password"
            placeholder="••••••••"
            value={form.senha}
            onChange={(e) => update('senha', e.target.value)}
          />
        </div>

        <div className="form-field full">
          <label>Confirmar senha *</label>
          <input
            type="password"
            placeholder="••••••••"
            value={form.confirmarSenha}
            onChange={(e) => update('confirmarSenha', e.target.value)}
          />
        </div>

        <div className="form-field full">
          <label>Perfil *</label>
          <select value={form.perfil} onChange={(e) => update('perfil', e.target.value)}>
            <option value="administrador">administrador</option>
            <option value="funcionario">funcionário</option>
          </select>
        </div>

        {error && <p className="form-error">{error}</p>}
      </form>
    </Modal>
  )
}
