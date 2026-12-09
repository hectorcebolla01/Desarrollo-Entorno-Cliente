// Página de tarjetas. DATOS SIMULADOS (src/data/mockData.js): no se gestionan tarjetas reales.
import { cards } from '../data/mockData.js'

function Cards() {
  return (
    <section>
      <div className="d-flex align-items-center gap-2 mb-4">
        <h1 className="mb-0">Tarjetas</h1>
        <span className="badge text-bg-secondary">Datos simulados</span>
      </div>

      <div className="row g-3">
        {cards.map((card) => (
          <div key={card.id} className="col-md-6 col-lg-4">
            <div className="card card-body h-100 bank-card">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-bold">Tarjeta {card.type}</span>
                <span className={`badge ${card.status === 'Activa' ? 'text-bg-success' : 'text-bg-danger'}`}>
                  {card.status}
                </span>
              </div>
              {/* Solo mostramos los 4 últimos dígitos, como hacen los bancos */}
              <span className="fs-5 font-monospace">•••• •••• •••• {card.lastDigits}</span>
              <span className="small text-muted mt-2">{card.holder}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Cards
