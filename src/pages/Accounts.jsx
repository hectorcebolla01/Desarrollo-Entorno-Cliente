// Página de cuentas. DATOS SIMULADOS (src/data/mockData.js): la API no tiene cuentas
import { accounts } from '../data/mockData.js'
import { formatMoney } from '../utils/formatMoney.js'

function Accounts() {
  return (
    <section>
      <div className="d-flex align-items-center gap-2 mb-4">
        <h1 className="mb-0">Cuentas</h1>
        <span className="badge text-bg-secondary">Datos simulados</span>
      </div>

      <div className="row g-3">
        {accounts.map((account) => (
          <div key={account.id} className="col-md-6 col-lg-4">
            <div className="card card-body h-100">
              <span className="text-muted small">{account.type}</span>
              <span className="fs-4 fw-bold my-1">{formatMoney(account.balance)}</span>
              <span className="small font-monospace">{account.number}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Accounts
