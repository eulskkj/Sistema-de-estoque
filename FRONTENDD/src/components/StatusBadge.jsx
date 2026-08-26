import './StatusBadge.css'

/** tone: 'normal' | 'critico' | 'zerado' | 'entrada' | 'saida' | 'neutro' */
export default function StatusBadge({ tone = 'neutro', children }) {
  return <span className={`status-badge tone-${tone}`}>{children}</span>
}
