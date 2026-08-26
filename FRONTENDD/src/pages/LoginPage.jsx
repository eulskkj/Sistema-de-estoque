import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './LoginPage.css'

const FEATURES = [
  {
    id: 'produtos',
    title: 'Gestão de Produtos',
    description: 'Cadastro completo com SKU, categorias e estoque mínimo.',
    tone: 'amber',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M4 7.5 12 12l8-4.5M12 12v9" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'movimentacoes',
    title: 'Entradas & Saídas',
    description: 'Registro de movimentações com histórico completo.',
    tone: 'blue',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M7 11V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="m9 15 3 3 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'alertas',
    title: 'Alertas Automáticos',
    description: 'Notificações de estoque crítico e vencido em tempo real.',
    tone: 'red',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 3v3M12 3a6 6 0 0 1 6 6v3.5l1.6 3.1a1 1 0 0 1-.9 1.4H5.3a1 1 0 0 1-.9-1.4L6 12.5V9a6 6 0 0 1 6-6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M9.5 19a2.5 2.5 0 0 0 5 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'acesso',
    title: 'Controle de Acesso',
    description: 'Perfis de administrador e funcionário com permissões.',
    tone: 'violet',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M5 20c0-3.3 3.1-6 7-6s7 2.7 7 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
]

const ROLES = {
  administrador: {
    label: 'Administrador',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="m4 8 3.2 2.2L12 5l4.8 5.2L20 8l-1.4 9H5.4L4 8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  funcionario: {
    label: 'Funcionário',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M5 19.5c0-3.6 3.2-6.2 7-6.2s7 2.6 7 6.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
}

function RoleToggle({ role, onChange }) {
  return (
    <div className="role-block">
      <span className="field-label">Entrar como</span>
      <div className="role-toggle" role="tablist" aria-label="Tipo de acesso">
        {Object.entries(ROLES).map(([key, r]) => (
          <button
            type="button"
            key={key}
            role="tab"
            aria-selected={role === key}
            className={`role-btn${role === key ? ' active' : ''}`}
            onClick={() => onChange(key)}
          >
            <span className="role-icon">{r.icon}</span>
            {r.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function LoginPage({ defaultRole = 'funcionario' }) {
  const navigate = useNavigate()

  // 'login' ou 'cadastro'
  const [mode, setMode] = useState('login')

  // ---- estado do formulário de login ----
  const [role, setRole] = useState(defaultRole)
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // ---- estado do formulário de criar conta ----
  const [novoNome, setNovoNome] = useState('')
  const [novoEmail, setNovoEmail] = useState('')
  const [novoRole, setNovoRole] = useState(defaultRole)
  const [novaSenha, setNovaSenha] = useState('')
  const [novaSenhaConfirma, setNovaSenhaConfirma] = useState('')
  const [signupError, setSignupError] = useState('')
  const [signupSuccess, setSignupSuccess] = useState('')
  const [signupLoading, setSignupLoading] = useState(false)

  function switchMode(nextMode) {
    setMode(nextMode)
    setError('')
    setSignupError('')
    setSignupSuccess('')
  }

  function handleRoleChange(nextRole) {
    setRole(nextRole)
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!usuario.trim() || !senha.trim()) {
      setError('Preencha usuário e senha para continuar.')
      return
    }
    if (senha.trim().length < 4) {
      setError('A senha deve ter pelo menos 4 caracteres.')
      return
    }

    setLoading(true)

    try {
      const resposta = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: usuario.trim(), senha }),
      })

      const dados = await resposta.json()
      console.log('RESPOSTA DO LOGIN:', dados)

      if (!resposta.ok) {
        setError(dados.erro || dados.mensagem || 'Usuário ou senha inválidos.')
        setLoading(false)
        return
      }

      if (!dados.usuario) {
        setError('O servidor não retornou os dados do usuário.')
        setLoading(false)
        return
      }

      let roleBanco
      if (dados.usuario.tipo === 'ADMINISTRADOR') {
        roleBanco = 'administrador'
      } else if (dados.usuario.tipo === 'FUNCIONARIO') {
        roleBanco = 'funcionario'
      } else {
        setError('Tipo de usuário inválido.')
        setLoading(false)
        return
      }

      if (roleBanco !== role) {
        setError(`Este usuário deve entrar como ${roleBanco === 'administrador' ? 'Administrador' : 'Funcionário'}.`)
        setLoading(false)
        return
      }

      const sessao = {
        usuario: dados.usuario.nome,
        role: roleBanco,
        token: dados.token,
        id_usuario: dados.usuario.id_usuario,
        email: dados.usuario.email,
        entrouEm: new Date().toISOString(),
      }

      localStorage.setItem('autolog:session', JSON.stringify(sessao))
      setLoading(false)
      navigate('/dashboard')
    } catch (err) {
      console.error('ERRO AO FAZER LOGIN:', err)
      setError('Não foi possível conectar ao servidor. Verifique se o backend está funcionando.')
      setLoading(false)
    }
  }

  async function handleSignup(e) {
    e.preventDefault()
    setSignupError('')
    setSignupSuccess('')

    if (!novoNome.trim() || !novoEmail.trim() || !novaSenha || !novaSenhaConfirma) {
      setSignupError('Preencha todos os campos obrigatórios.')
      return
    }
    if (novaSenha.length < 6) {
      setSignupError('A senha deve ter pelo menos 6 caracteres.')
      return
    }
    if (novaSenha !== novaSenhaConfirma) {
      setSignupError('As senhas não coincidem.')
      return
    }

    setSignupLoading(true)

    try {
      const resposta = await fetch('http://localhost:3000/api/usuarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: novoNome.trim(),
          email: novoEmail.trim(),
          senha: novaSenha,
          tipo: novoRole === 'administrador' ? 'ADMINISTRADOR' : 'FUNCIONARIO',
        }),
      })

      const dados = await resposta.json()

      if (!resposta.ok) {
        setSignupError(dados.erro || dados.mensagem || 'Não foi possível criar a conta.')
        setSignupLoading(false)
        return
      }

      // Sucesso: volta pro login já com o e-mail preenchido
      setSignupSuccess('Conta criada com sucesso! Já pode entrar com sua senha.')
      setUsuario(novoEmail.trim())
      setRole(novoRole)
      setSenha('')
      setNovoNome('')
      setNovoEmail('')
      setNovaSenha('')
      setNovaSenhaConfirma('')
      setSignupLoading(false)
      setMode('login')
    } catch (err) {
      console.error('ERRO AO CRIAR CONTA:', err)
      setSignupError('Não foi possível conectar ao servidor. Verifique se o backend está funcionando.')
      setSignupLoading(false)
    }
  }

  return (
    <div className="login-screen">
      <section className="login-panel">
        <header className="brand">
          <div className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M4 8.5 12 13l8-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M12 13v7" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </div>
          <div>
            <p className="brand-name">AutoLog</p>
            <p className="brand-tagline">Gestão de Estoque</p>
          </div>
        </header>

        <div className="login-form-wrap">
          {mode === 'login' ? (
            <>
              <h1 className="login-title">
                Bem-vindo
                <br />
                <span>de volta.</span>
              </h1>
              <p className="login-subtitle">Faça login para continuar gerenciando seu estoque.</p>

              {signupSuccess && <p className="form-success" role="status">{signupSuccess}</p>}

              <form className="login-form" onSubmit={handleSubmit} noValidate>
                <label className="field">
                  <span className="field-label">Usuário</span>
                  <input
                    type="text"
                    autoComplete="username"
                    placeholder={role === 'administrador' ? 'administrador' : 'funcionário'}
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field-label">Senha</span>
                  <input
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                  />
                </label>

                <RoleToggle role={role} onChange={handleRoleChange} />

                {error && <p className="form-error" role="alert">{error}</p>}

                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? 'Entrando...' : 'Entrar no Sistema'}
                  {!loading && (
                    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </form>

              <p className="login-switch">
                Ainda não tem conta?{' '}
                <button type="button" className="login-switch-link" onClick={() => switchMode('cadastro')}>
                  Criar conta
                </button>
              </p>
            </>
          ) : (
            <>
              <h1 className="login-title">
                Criar
                <br />
                <span>conta nova.</span>
              </h1>
              <p className="login-subtitle">Preencha seus dados para acessar o AutoLog.</p>

              <form className="login-form" onSubmit={handleSignup} noValidate>
                <label className="field">
                  <span className="field-label">Nome completo</span>
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder="Ex: Elisa Souza"
                    value={novoNome}
                    onChange={(e) => setNovoNome(e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field-label">E-mail</span>
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="voce@empresa.com"
                    value={novoEmail}
                    onChange={(e) => setNovoEmail(e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field-label">Senha</span>
                  <input
                    type="password"
                    autoComplete="new-password"
                    placeholder="••••••••"
                    value={novaSenha}
                    onChange={(e) => setNovaSenha(e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field-label">Confirmar senha</span>
                  <input
                    type="password"
                    autoComplete="new-password"
                    placeholder="••••••••"
                    value={novaSenhaConfirma}
                    onChange={(e) => setNovaSenhaConfirma(e.target.value)}
                  />
                </label>

                <RoleToggle role={novoRole} onChange={setNovoRole} />

                {signupError && <p className="form-error" role="alert">{signupError}</p>}

                <button type="submit" className="submit-btn" disabled={signupLoading}>
                  {signupLoading ? 'Criando conta...' : 'Criar Conta'}
                  {!signupLoading && (
                    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </form>

              <p className="login-switch">
                Já tem conta?{' '}
                <button type="button" className="login-switch-link" onClick={() => switchMode('login')}>
                  Fazer login
                </button>
              </p>
            </>
          )}

          <p className="login-footnote">2024 AutoLog · Qualquer dúvida, chame o suporte</p>
        </div>
      </section>

      <section className="features-panel">
        <div className="features-glow" aria-hidden="true" />
        <p className="features-eyebrow">Recursos de sistema</p>
        <h2 className="features-title">
          Controle total do seu
          <br />
          <span>estoque em tempo real</span>
        </h2>

        <ul className="features-list">
          {FEATURES.map((f) => (
            <li className={`feature-card tone-${f.tone}`} key={f.id}>
              <span className="feature-icon">{f.icon}</span>
              <div>
                <p className="feature-title">{f.title}</p>
                <p className="feature-desc">{f.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
