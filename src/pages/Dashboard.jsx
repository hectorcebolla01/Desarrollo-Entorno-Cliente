// Página de inicio (Dashboard). Mezcla dos tipos de datos:
//   - REALES de la API: perfil del cliente (GET /profile), mis próximas citas
//     (GET /date/getByUser, con el hook useAppointments) y total de citas del banco (GET /dates).
//   - SIMULADOS: saldo, ingresos, gastos y últimos movimientos (src/data/mockData.js).
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getProfile } from '../services/clientService.js'
import { getAllAppointments } from '../services/appointmentService.js'
import { useAppointments } from '../hooks/useAppointments.js'
import { accounts, transactions } from '../data/mockData.js'
import { formatMoney } from '../utils/formatMoney.js'
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react'
import { formatAppointmentDate, formatShortDate } from '../utils/dateUtils.js'
import Swal from 'sweetalert2'


// Cálculos con los datos simulados (se hacen una vez, fuera del componente).
const totalBalance = accounts.reduce((total, account) => total + account.balance, 0)
const income = transactions.filter((t) => t.amount > 0).reduce((total, t) => total + t.amount, 0)
const expenses = transactions.filter((t) => t.amount < 0).reduce((total, t) => total + t.amount, 0)
const lastTransactions = transactions.slice(0, 5)

function Dashboard() {
  const [profile, setProfile] = useState(null)
  const [totalAppointments, setTotalAppointments] = useState(0)
  const { appointments } = useAppointments()

  // Al entrar: pedimos a la vez el perfil y todas las citas del banco.
  useEffect(() => {
    Promise.all([getProfile(), getAllAppointments()])
      .then(([profileData, allAppointments]) => {
        setProfile(profileData)
        setTotalAppointments(allAppointments.length)
      })
      .catch((err) => Swal.fire('Error al cargar el inicio', err.message, 'error'))
  }, [])

  return (
    <section>
      <h1 className="mb-1">Hola, {profile ? profile.name || profile.username : '...'}</h1>
      <p className="text-muted mb-4">Este es el resumen de tu banca.</p>

      {/* ---- Resumen financiero (SIMULADO) ---- */}
      <div className="d-flex align-items-center gap-2 mb-2">
        <h2 className="h5 mb-0">Tus finanzas</h2>
        <span className="badge text-bg-secondary">Datos simulados</span>
      </div>
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card card-body">
            <span className="text-muted small d-flex align-items-center gap-2">
              <Wallet size={18} />
              Saldo total
            </span>
            <span className="fs-4 fw-bold">{formatMoney(totalBalance)}</span>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-body">
            <span className="text-muted small d-flex align-items-center gap-2">
              <TrendingUp size={18} className="text-success" />
              Ingresos
            </span>
            <span className="fs-4 fw-bold text-success">{formatMoney(income)}</span>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-body">
            <span className="text-muted small d-flex align-items-center gap-2">
              <TrendingDown size={18} className="text-danger" />
              Gastos
            </span>
            <span className="fs-4 fw-bold text-danger">{formatMoney(expenses)}</span>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* ---- Últimos movimientos (SIMULADO) ---- */}
        <div className="col-lg-6">
          <div className="card card-body h-100">
            <h2 className="h6">Últimos movimientos</h2>
            <ul className="list-group list-group-flush">
              {lastTransactions.map((t) => (
                <li key={t.id} className="list-group-item d-flex justify-content-between px-0">
                  <span>
                    {t.concept}
                    <span className="d-block small text-muted">{formatShortDate(t.date)}</span>
                  </span>
                  <span className={t.amount > 0 ? 'text-success' : 'text-danger'}>
                    {formatMoney(t.amount)}
                  </span>
                </li>
              ))}
            </ul>
            <Link to="/transactions" className="mt-2">Ver todos los movimientos</Link>
          </div>
        </div>

        {/* ---- Próximas citas (REAL, API) ---- */}
        <div className="col-lg-6">
          <div className="card card-body h-100">
            <h2 className="h6">Tus próximas citas</h2>
            {appointments.length === 0 ? (
              <p className="text-muted">No tienes citas pendientes.</p>
            ) : (
              <ul className="list-group list-group-flush">
                {appointments.slice(0, 3).map((appointment) => (
                  <li key={`${appointment.center}-${appointment.date}`} className="list-group-item px-0">
                    <strong>{appointment.center}</strong>
                    <span className="d-block small text-muted">{formatAppointmentDate(appointment.date)}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="small text-muted mt-2 mb-1">
              Citas activas en todo MADBANK: {totalAppointments}
            </p>
            <Link to="/appointments">Gestionar mis citas</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard

