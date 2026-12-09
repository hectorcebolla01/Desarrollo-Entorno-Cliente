// Página de movimientos. DATOS SIMULADOS (src/data/mockData.js): la API no tiene movimientos
// Permite buscar por concepto y filtrar por tipo (ingreso/gasto) y por categoría
import { useState } from 'react'
import { transactions } from '../data/mockData.js'
import { formatMoney } from '../utils/formatMoney.js'
import { formatShortDate } from '../utils/dateUtils.js'

// Lista de categorías sin repetir, sacada de los propios movimientos
const categories = [...new Set(transactions.map((t) => t.category))]

function Transactions() {
  // Estado de los filtros (lo único que cambia en esta página)
  const [search, setSearch] = useState('')
  const [type, setType] = useState('all') // 'all' | 'income' | 'expense'
  const [category, setCategory] = useState('all')

  // La lista filtrada NO va en un useState: se calcula a partir de los filtros en cada render
  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.concept.toLowerCase().includes(search.toLowerCase())
    const matchesType = type === 'all' || (type === 'income' ? t.amount > 0 : t.amount < 0)
    const matchesCategory = category === 'all' || t.category === category
    return matchesSearch && matchesType && matchesCategory
  })

  return (
    <section>
      <div className="d-flex align-items-center gap-2 mb-4">
        <h1 className="mb-0">Transacciones</h1>
        <span className="badge text-bg-secondary">Datos simulados</span>
      </div>

      {/* ---- Filtros ---- */}
      <div className="row g-2 mb-3">
        <div className="col-md-6">
          <input type="search" className="form-control" placeholder="Buscar por concepto"
            value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>
        <div className="col-md-3">
          <select className="form-select" value={type} onChange={(event) => setType(event.target.value)}>
            <option value="all">Ingresos y gastos</option>
            <option value="income">Solo ingresos</option>
            <option value="expense">Solo gastos</option>
          </select>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">Todas las categorías</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ---- Tabla ---- */}
      <div className="card">
        <table className="table table-hover mb-0">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Concepto</th>
              <th>Categoría</th>
              <th className="text-end">Importe</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t) => (
              <tr key={t.id}>
                <td>{formatShortDate(t.date)}</td>
                <td>{t.concept}</td>
                <td>{t.category}</td>
                <td className={`text-end ${t.amount > 0 ? 'text-success' : 'text-danger'}`}>
                  {formatMoney(t.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredTransactions.length === 0 && (
          <p className="text-muted text-center my-3">No hay movimientos con esos filtros.</p>
        )}
      </div>
    </section>
  )
}

export default Transactions
