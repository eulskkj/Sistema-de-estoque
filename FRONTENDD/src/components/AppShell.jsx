import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import './AppShell.css'

export default function AppShell({ children }) {
  const navigate = useNavigate()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem('autolog:session')
    if (!raw) {
      navigate('/login/funcionario')
      return
    }
    setReady(true)
  }, [navigate])

  if (!ready) return null

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-content">{children}</main>
    </div>
  )
}
