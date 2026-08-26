import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Produtos from './pages/Produtos.jsx'
import Categorias from './pages/Categorias.jsx'
import Entradas from './pages/Entradas.jsx'
import Saidas from './pages/Saidas.jsx'
import Alertas from './pages/Alertas.jsx'
import Relatorios from './pages/Relatorios.jsx'
import ReportPrint from './pages/ReportPrint.jsx'
import ReportCriticos from './pages/ReportCriticos.jsx'
import ReportPosicao from './pages/ReportPosicao.jsx'
import Usuarios from './pages/Usuarios.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login/funcionario" replace />} />
      <Route path="/login/funcionario" element={<LoginPage defaultRole="funcionario" />} />
      <Route path="/login/admin" element={<LoginPage defaultRole="administrador" />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/produtos" element={<Produtos />} />

      <Route path="/categorias" element={<Categorias />} />
      <Route path="/entradas" element={<Entradas />} />
      <Route path="/saidas" element={<Saidas />} />
      <Route path="/alertas" element={<Alertas />} />
      <Route path="/relatorios" element={<Relatorios />} />
      <Route path="/relatorios/imprimir" element={<ReportPrint />} />
      <Route path="/relatorios/criticos" element={<ReportCriticos />} />
      <Route path="/relatorios/posicao" element={<ReportPosicao />} />
      <Route path="/usuarios" element={<Usuarios />} />

      <Route path="*" element={<Navigate to="/login/funcionario" replace />} />
    </Routes>
  )
}
