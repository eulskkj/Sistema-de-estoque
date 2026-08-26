export const PRODUTOS_MOCK = [
  { sku: 'ARR-001', nome: 'Arroz Tipo 1 5kg', categoria: 'Alimentos', qtd: 48, minimo: 20 },
  { sku: 'FEI-001', nome: 'Feijão Carioca 1kg', categoria: 'Alimentos', qtd: 8, minimo: 15 },
  { sku: 'OLE-001', nome: 'Óleo de Soja 900ml', categoria: 'Alimentos', qtd: 35, minimo: 15 },
  { sku: 'AGU-001', nome: 'Água Mineral 500ml', categoria: 'Bebidas', qtd: 120, minimo: 30 },
  { sku: 'SUC-001', nome: 'Suco de Laranja 1L', categoria: 'Bebidas', qtd: 0, minimo: 12 },
  { sku: 'DET-001', nome: 'Detergente 500ml', categoria: 'Limpeza', qtd: 3, minimo: 10 },
  { sku: 'SAB-001', nome: 'Sabão em Pó 1kg', categoria: 'Limpeza', qtd: 22, minimo: 8 },
  { sku: 'SHA-001', nome: 'Shampoo 400ml', categoria: 'Higiene', qtd: 4, minimo: 10 },
]

export const CATEGORIA_ICONE = {
  Alimentos: '🍚',
  Bebidas: '🧃',
  Limpeza: '🧽',
  Higiene: '🧴',
}

/** Classifica um produto pelo saldo atual x mínimo configurado. */
export function classificar(qtd, minimo) {
  if (qtd <= 0) return { tone: 'zerado', status: 'Zerado' }
  if (minimo > 0 && qtd < minimo) return { tone: 'critico', status: 'Crítico' }
  return { tone: 'normal', status: 'Normal' }
}

export function nivelPercentual(qtd, minimo) {
  if (minimo <= 0) return 100
  const alvo = minimo * 2 // consideramos "cheio" em 2x o mínimo configurado
  return Math.max(0, Math.min(100, Math.round((qtd / alvo) * 100)))
}

export function agruparPorCategoria(produtos) {
  const grupos = {}
  produtos.forEach((p) => {
    if (!grupos[p.categoria]) grupos[p.categoria] = []
    grupos[p.categoria].push(p)
  })
  return grupos
}
