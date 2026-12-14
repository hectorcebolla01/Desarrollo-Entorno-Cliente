// Página "Citas bancarias". Por ahora solo muestra un título:
// - Lista "Mis citas" (GET /date/getByUser, a través del hook useAppointments)
// - Formulario para pedir cita (GET /centers para el desplegable + POST /date/create)
// - Botón para cancelar (POST /date/delete)
// - Consulta de horas ocupadas en un día (POST /date/getByDay)
import { useState, useEffect } from 'react'
import Swal from 'sweetalert2'
import { useAppointments } from '../hooks/useAppointments.js'
import { getOffices } from '../services/officeService.js'
import {
  createAppointment,
  cancelAppointment,
  getAppointmentsByDay,
  ActualAppointment
} from '../services/appointmentService.js'
import { toApiDate, toApiDay, formatAppointmentDate } from '../utils/dateUtils.js'

import Loading from '../components/common/Loading.jsx'
import Button from '../components/common/Button.jsx'

// Horario de las oficinas: la API solo acepta horas en punto
const HOURS = ['09', '10', '11', '12', '13', '16', '17', '18']

function Appointments() {
  // Mis citas: las carga el hook personalizado
  const { appointments, loading, error, reload } = useAppointments()

  // Oficinas para el desplegable del formulario.
  const [offices, setOffices] = useState([])

  // Formulario de nueva cita.
  const [form, setForm] = useState({ center: '', day: '', hour: HOURS[0] })
  const [saving, setSaving] = useState(false)

  // Consulta por día
  const [searchDay, setSearchDay] = useState('')
  const [dayAppointments, setDayAppointments] = useState(null) // null = aún no se ha buscado

  // Al entrar en la página, cargamos las oficinas una sola vez.
  useEffect(() => {
    getOffices()
      .then((data) => setOffices(data))
      .catch((err) => Swal.fire('Error al cargar las oficinas', err.message, 'error'))
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  async function handleCreate(event) {
    event.preventDefault()
    setSaving(true)
    try {
      if (ActualAppointment(form.day)) {
        await createAppointment(form.center, toApiDate(form.day, form.hour))
        Swal.fire('Cita reservada', 'Te esperamos en la oficina', 'success')
        setForm({ ...form, day: '' })
        reload() // volvemos a pedir "Mis citas" para ver la nueva
      }
    } catch (err) {
      // 409 franja ocupada, 400 oficina o fecha incorrecta...
      Swal.fire('No se ha podido reservar', err.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  async function handleCancel(appointment) {
    const result = await Swal.fire({
      title: '¿Cancelar la cita?',
      text: `${appointment.center} · ${formatAppointmentDate(appointment.date)}`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, cancelar',
      cancelButtonText: 'No',
    })
    if (!result.isConfirmed) return

    try {
      await cancelAppointment(appointment.center, appointment.date)
      Swal.fire('Cita cancelada', '', 'success')
      reload()
    } catch (err) {
      Swal.fire('No se ha podido cancelar', err.message, 'error')
    }
  }

  async function handleSearchDay(event) {
    event.preventDefault()
    try {
      const data = await getAppointmentsByDay(toApiDay(searchDay))
      setDayAppointments(data)
    } catch (err) {
      Swal.fire('Error en la búsqueda', err.message, 'error')
    }
  }

  return (
    <section>
      <h1 className="mb-4">Citas bancarias</h1>

      <div className="row g-4">
        {/* ---- Nueva cita ---- */}
        <div className="col-lg-5">
          <form className="card card-body" onSubmit={handleCreate}>
            <h2 className="h5 mb-3">Pedir cita con un asesor</h2>

            <label htmlFor="center" className="form-label">Oficina</label>
            <select id="center" name="center" className="form-select mb-3"
              value={form.center} onChange={handleChange} required>
              <option value="">Elige una oficina</option>
              {offices.map((office) => (
                <option key={office.name} value={office.name}>{office.name}</option>
              ))}
            </select>

            <label htmlFor="day" className="form-label">Día</label>
            <input id="day" name="day" type="date" className="form-control mb-3"
              value={form.day} onChange={handleChange} required />

            <label htmlFor="hour" className="form-label">Hora</label>
            <select id="hour" name="hour" className="form-select mb-3"
              value={form.hour} onChange={handleChange}>
              {HOURS.map((hour) => (
                <option key={hour} value={hour}>{hour}:00</option>
              ))}
            </select>

            <Button type="submit" loading={saving} loadingText="Guardando...">
              Crear oficina
            </Button>
          </form>
        </div>

        {/* ---- Mis citas ---- */}
        <div className="col-lg-7">
          <div className="card card-body">
            <h2 className="h5 mb-3">Mis citas</h2>

            {loading && <Loading text="Cargando citas..." />}
            {error && <div className="alert alert-danger">{error}</div>}
            {!loading && !error && appointments.length === 0 && (
              <p className="text-muted">No tienes citas pendientes.</p>
            )}

            <ul className="list-group">
              {appointments.map((appointment) => (
                <li key={`${appointment.center}-${appointment.date}`}
                  className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{appointment.center}</strong>
                    <div className="small text-muted">{formatAppointmentDate(appointment.date)}</div>
                  </div>
                  <button type="button" className="btn btn-outline-danger btn-sm"
                    onClick={() => handleCancel(appointment)}>
                    Cancelar
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ---- Horas ocupadas en un día ---- */}
      <div className="card card-body mt-4">
        <h2 className="h5 mb-3">Consultar horas ocupadas</h2>
        <form className="d-flex gap-2 mb-3" onSubmit={handleSearchDay}>
          <input type="date" className="form-control" style={{ maxWidth: '220px' }}
            value={searchDay} onChange={(event) => setSearchDay(event.target.value)} required />
          <button type="submit" className="btn btn-outline-primary">Buscar</button>
        </form>

        {dayAppointments !== null && dayAppointments.length === 0 && (
          <p className="text-muted mb-0">Ese día no hay ninguna hora ocupada.</p>
        )}
        {dayAppointments !== null && dayAppointments.length > 0 && (
          <ul className="mb-0">
            {dayAppointments.map((appointment) => (
              <li key={`${appointment.center}-${appointment.date}`}>
                {appointment.date.slice(11, 16)} · {appointment.center}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
export default Appointments
