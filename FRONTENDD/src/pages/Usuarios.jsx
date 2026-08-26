import { useEffect, useState } from 'react'

import AppShell from '../components/AppShell.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import UserFormModal from '../components/UserFormModal.jsx'

import './Usuarios.css'

const AVATAR_COLORS = [
  '#7bdb63',
  '#7c8bf0',
  '#ff9a62',
  '#63b7e8',
  '#f0729c',
  '#f5b942',
]

export default function Usuarios() {

  const [usuarios, setUsuarios] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // ==========================================
  // BUSCAR USUÁRIOS
  // ==========================================

  async function carregarUsuarios() {

    try {

      setLoading(true)
      setError('')

      const resposta = await fetch(
        'http://localhost:3000/api/usuarios'
      )

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(
          dados.erro || 'Erro ao carregar usuários'
        )
      }

      setUsuarios(dados)

    } catch (erro) {

      console.error(
        'Erro ao carregar usuários:',
        erro
      )

      setError(
        'Não foi possível carregar os usuários.'
      )

    } finally {

      setLoading(false)
    }
  }

  // ==========================================
  // CARREGAR AO ABRIR A PÁGINA
  // ==========================================

  useEffect(() => {
    carregarUsuarios()
  }, [])

  // ==========================================
  // CADASTRAR USUÁRIO
  // ==========================================

  async function handleSave(data) {

    try {

      setError('')

      const resposta = await fetch(
        'http://localhost:3000/api/usuarios',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            nome: data.nome,
            email: data.email,
            senha: data.senha,
            tipo:
              data.perfil === 'administrador'
                ? 'ADMINISTRADOR'
                : 'FUNCIONARIO',
          }),
        }
      )

      const resultado = await resposta.json()

      if (!resposta.ok) {
        throw new Error(
          resultado.erro ||
          'Erro ao cadastrar usuário'
        )
      }

      setModalOpen(false)

      await carregarUsuarios()

    } catch (erro) {

      console.error(
        'Erro ao cadastrar usuário:',
        erro
      )

      setError(
        erro.message ||
        'Erro ao cadastrar usuário'
      )
    }
  }

  // ==========================================
  // ALTERAR STATUS
  // ==========================================

  async function toggleAtivo(usuario) {

    try {

      const novoStatus =
        usuario.status === 1 ? 0 : 1

      const resposta = await fetch(
        `http://localhost:3000/api/usuarios/${usuario.id_usuario}/status`,
        {
          method: 'PATCH',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            status: novoStatus,
          }),
        }
      )

      const resultado = await resposta.json()

      if (!resposta.ok) {
        throw new Error(
          resultado.erro ||
          'Erro ao alterar status'
        )
      }

      await carregarUsuarios()

    } catch (erro) {

      console.error(
        'Erro ao alterar status:',
        erro
      )

      setError(
        erro.message ||
        'Erro ao alterar status'
      )
    }
  }

  // ==========================================
  // EXCLUIR USUÁRIO
  // ==========================================

  async function handleDelete(id) {

    const confirmar = window.confirm(
      'Tem certeza que deseja excluir este usuário?'
    )

    if (!confirmar) {
      return
    }

    try {

      const resposta = await fetch(
        `http://localhost:3000/api/usuarios/${id}`,
        {
          method: 'DELETE',
        }
      )

      const resultado = await resposta.json()

      if (!resposta.ok) {
        throw new Error(
          resultado.erro ||
          'Erro ao excluir usuário'
        )
      }

      await carregarUsuarios()

    } catch (erro) {

      console.error(
        'Erro ao excluir usuário:',
        erro
      )

      setError(
        erro.message ||
        'Erro ao excluir usuário'
      )
    }
  }

  return (
    <AppShell>

      <PageHeader
        breadcrumb="autolog / usuarios"
        title="Usuários"
      >

        <button
          className="btn-primary"
          onClick={() => setModalOpen(true)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            width="14"
            height="14"
          >
            <path
              d="M12 5v14M5 12h14"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          Novo Usuário
        </button>

      </PageHeader>

      {error && (
        <div className="form-error">
          {error}
        </div>
      )}

      <div className="panel">

        <div className="panel-head">

          <h2>
            <span className="panel-icon">
              👥
            </span>

            Gerenciar Usuários
          </h2>

          <StatusBadge tone="neutro">
            {usuarios.length} usuários
          </StatusBadge>

        </div>

        <div className="table-scroll">

          <table className="data-table">

            <thead>

              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Perfil</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>

            </thead>

            <tbody>

              {loading && (
                <tr>
                  <td
                    colSpan={5}
                    className="empty-row"
                  >
                    Carregando usuários...
                  </td>
                </tr>
              )}

              {!loading &&
                usuarios.map((u, i) => (

                  <tr
                    key={u.id_usuario}
                  >

                    <td>

                      <div className="user-row">

                        <span
                          className="user-row-avatar"
                          style={{
                            background:
                              AVATAR_COLORS[
                                i %
                                AVATAR_COLORS.length
                              ],
                          }}
                        >
                          {u.nome?.[0]?.toUpperCase()}
                        </span>

                        <span className="cell-strong">
                          {u.nome}
                        </span>

                      </div>

                    </td>

                    <td className="cell-muted cell-mono">
                      {u.email}
                    </td>

                    <td>

                      <StatusBadge
                        tone={
                          u.tipo ===
                          'ADMINISTRADOR'
                            ? 'admin'
                            : 'info'
                        }
                      >
                        {u.tipo ===
                        'ADMINISTRADOR'
                          ? '👑 Admin'
                          : '👤 Funcionário'}
                      </StatusBadge>

                    </td>

                    <td>

                      <StatusBadge
                        tone={
                          u.status === 1
                            ? 'normal'
                            : 'neutro'
                        }
                      >
                        {u.status === 1
                          ? '● Ativo'
                          : '○ Inativo'}
                      </StatusBadge>

                    </td>

                    <td>

                      <div className="icon-actions">

                        <button
                          className={
                            `toggle-btn ${
                              u.status === 1
                                ? 'is-active'
                                : 'is-inactive'
                            }`
                          }
                          onClick={() =>
                            toggleAtivo(u)
                          }
                        >
                          {u.status === 1
                            ? 'Desativar'
                            : 'Ativar'}
                        </button>

                        <button
                          className="icon-btn delete"
                          title="Excluir"
                          onClick={() =>
                            handleDelete(
                              u.id_usuario
                            )
                          }
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <path
                              d="M5 7h14M9.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2M7 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h5.4a1.5 1.5 0 0 0 1.5-1.4L17 7"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              {!loading &&
                usuarios.length === 0 && (

                  <tr>
                    <td
                      colSpan={5}
                      className="empty-row"
                    >
                      Nenhum usuário cadastrado ainda.
                    </td>
                  </tr>

                )}

            </tbody>

          </table>

        </div>

      </div>

      <UserFormModal
        open={modalOpen}
        onClose={() =>
          setModalOpen(false)
        }
        onSave={handleSave}
      />

    </AppShell>
  )
}
