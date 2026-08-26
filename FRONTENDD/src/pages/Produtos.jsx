import { useMemo, useState } from 'react'
import AppShell from '../components/AppShell.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import ProductFormModal from '../components/ProductFormModal.jsx'
import './Produtos.css'

function statusFromQtd(qtd, minimo) {
  const q = Number(qtd) || 0
  const min = Number(minimo) || 0
  if (q <= 0) return { tone: 'zerado', status: 'Zerado', pct: 0 }
  if (min > 0 && q < min) return { tone: 'critico', status: 'Crítico', pct: Math.min(100, Math.round((q / min) * 100)) }
  return { tone: 'normal', status: 'Normal', pct: 100 }
}

const PRODUTOS = [
  { sku: 'ARR-001', nome: 'Arroz Tipo 1 5kg', categoria: 'Alimentos', qtd: 48, minimo: 20, pct: 100, tone: 'normal', status: 'Normal' },
  { sku: 'FEI-001', nome: 'Feijão Carioca 1kg', categoria: 'Alimentos', qtd: 8, minimo: 15, pct: 53, tone: 'critico', status: 'Crítico' },
  { sku: 'DET-001', nome: 'Detergente 500ml', categoria: 'Limpeza', qtd: 3, minimo: 10, pct: 15, tone: 'zerado', status: 'Crítico' },
  { sku: 'AGU-001', nome: 'Água Mineral 500ml', categoria: 'Bebidas', qtd: 120, minimo: 30, pct: 100, tone: 'normal', status: 'Normal' },
  { sku: 'SAB-001', nome: 'Sabão em Pó 1kg', categoria: 'Limpeza', qtd: 22, minimo: 8, pct: 100, tone: 'normal', status: 'Normal' },
  { sku: 'SHA-001', nome: 'Shampoo 400ml', categoria: 'Higiene', qtd: 4, minimo: 10, pct: 25, tone: 'zerado', status: 'Crítico' },
  { sku: 'OLE-001', nome: 'Óleo de Soja 900ml', categoria: 'Alimentos', qtd: 35, minimo: 15, pct: 100, tone: 'normal', status: 'Normal' },
  { sku: 'SUC-001', nome: 'Suco de Laranja 1L', categoria: 'Bebidas', qtd: 0, minimo: 12, pct: 0, tone: 'zerado', status: 'Zerado' },
]

export default function Produtos() {
  const [produtos, setProdutos] = useState(PRODUTOS)
  const [busca, setBusca] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase()
    if (!q) return produtos
    return produtos.filter(
      (p) => p.nome.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
    )
  }, [busca, produtos])

  function openNew() {
    setEditing(null)
    setModalOpen(true)
  }

  function openEdit(produto) {
    setEditing({
      nome: produto.nome,
      categoria: produto.categoria,
      sku: produto.sku,
      quantidade: produto.qtd,
      minimo: produto.minimo,
      descricao: produto.descricao || '',
    })
    setModalOpen(true)
  }

  function handleSave(data) {
    const { tone, status, pct } = statusFromQtd(data.quantidade, data.minimo)
    const novoProduto = {
      sku: data.sku,
      nome: data.nome,
      categoria: data.categoria,
      qtd: Number(data.quantidade) || 0,
      minimo: Number(data.minimo) || 0,
      descricao: data.descricao,
      pct,
      tone,
      status,
    }

    setProdutos((list) => {
      const existeIndex = list.findIndex((p) => p.sku === (editing?.sku || data.sku))
      if (editing && existeIndex >= 0) {
        const copy = [...list]
        copy[existeIndex] = novoProduto
        return copy
      }
      return [novoProduto, ...list]
    })
    setModalOpen(false)
  }

  function handleDelete(sku) {
    setProdutos((list) => list.filter((p) => p.sku !== sku))
  }

  return (
    <AppShell>
      <PageHeader breadcrumb="autolog / produtos" title="Produtos">
        <label className="search-input">
          <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6" /><path d="m20 20-3.6-3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          <input
            type="text"
            placeholder="Buscar produto ou SKU..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </label>
        <button className="btn-primary" onClick={openNew}>
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          Novo Produto
        </button>
      </PageHeader>

      <div className="panel">
        <div className="panel-head">
          <h2><span className="panel-icon">🗂️</span> Catálogo de Produtos</h2>
          <div className="panel-actions">
            <StatusBadge tone="neutro">{filtrados.length} itens</StatusBadge>
            <button className="btn-ghost">
              <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M4 6h16M7 6V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5V6M6 6l1 13.5A1.5 1.5 0 0 0 8.5 21h7a1.5 1.5 0 0 0 1.5-1.5L18 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Filtros
            </button>
            <button className="btn-ghost">
              <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M12 4v11m0 0-3.5-3.5M12 15l3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><path d="M4.5 17v2A1.5 1.5 0 0 0 6 20.5h12A1.5 1.5 0 0 0 19.5 19v-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              Exportar
            </button>
          </div>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Nome do Produto</th>
                <th>Categoria</th>
                <th>Qtd. Atual</th>
                <th>Mínimo</th>
                <th>Estoque</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((p) => (
                <tr key={p.sku}>
                  <td className="cell-muted cell-mono">{p.sku}</td>
                  <td className="cell-strong">{p.nome}</td>
                  <td><StatusBadge tone="neutro">{p.categoria}</StatusBadge></td>
                  <td className={p.tone === 'normal' ? 'cell-positive' : p.tone === 'zerado' ? 'cell-danger' : 'cell-warning'}>{p.qtd}</td>
                  <td className="cell-muted">{p.minimo}</td>
                  <td>
                    <span className="mini-bar">
                      <span className={`mini-bar-fill fill-${p.tone}`} style={{ width: `${p.pct}%` }} />
                    </span>
                  </td>
                  <td><StatusBadge tone={p.tone}>{p.status}</StatusBadge></td>
                  <td>
                    <div className="icon-actions">
                      <button className="icon-btn view" title="Visualizar">
                        <svg viewBox="0 0 24 24" fill="none"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.8" /></svg>
                      </button>
                      <button className="icon-btn duplicate" title="Duplicar">
                        <svg viewBox="0 0 24 24" fill="none"><rect x="8.5" y="8.5" width="11" height="11" rx="1.6" stroke="currentColor" strokeWidth="1.8" /><path d="M6.5 15.5h-1a1.6 1.6 0 0 1-1.6-1.6V6a1.6 1.6 0 0 1 1.6-1.6h7.9A1.6 1.6 0 0 1 15 6v1" stroke="currentColor" strokeWidth="1.8" /></svg>
                      </button>
                      <button className="icon-btn edit" title="Editar" onClick={() => openEdit(p)}>
                        <svg viewBox="0 0 24 24" fill="none"><path d="M4 20l.9-4.2L15.6 5.1a1.5 1.5 0 0 1 2.1 0l1.2 1.2a1.5 1.5 0 0 1 0 2.1L8.2 19.1 4 20Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
                      </button>
                      <button className="icon-btn delete" title="Excluir" onClick={() => handleDelete(p.sku)}>
                        <svg viewBox="0 0 24 24" fill="none"><path d="M5 7h14M9.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2M7 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h5.4a1.5 1.5 0 0 0 1.5-1.4L17 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtrados.length === 0 && (
                <tr>
                  <td colSpan={8} className="empty-row">Nenhum produto encontrado para "{busca}".</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ProductFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        initialData={editing}
      />
    </AppShell>
  )
}
