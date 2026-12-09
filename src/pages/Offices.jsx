// Página de oficinas bancarias (datos REALES de la API Flask)
// En la API son los "centros":
//   - GET /centers  -> lista de oficinas
//   - POST /centers -> crear una oficina nueva
import { useState, useEffect } from 'react'
import Swal from 'sweetalert2'
import { getOffices, createOffice } from '../services/officeService.js'
import { defaultOffices } from '../data/defaultOffices.js'

import Loading from '../components/common/Loading.jsx'
import Button from '../components/common/Button.jsx'

// Valores iniciales del formulario: los campos que acepta POST /centers
const initialForm = { name: '', address: '', phone: '' }

function Offices() {
  const [offices, setOffices] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(initialForm)
  const [saving, setSaving] = useState(false)

  // Pide la lista de oficinas a la API.
  function loadOffices() {
    return getOffices()
      .then((data) => setOffices(data))
      .catch((err) => Swal.fire('Error al cargar las oficinas', err.message, 'error'))
      .finally(() => setLoading(false))
  }

  // Al entrar en la página, cargamos las oficinas una vez.
  useEffect(() => {
    loadOffices()
  }, [])

  // Estado derivado: oficinas predeterminadas que todavía NO están en la API
  // Se recalcula en cada render a partir de "offices", no hace falta otro useState
  const officeNames = offices.map((office) => office.name)
  const misingOffice = defaultOffices.filter((office) => !officeNames.includes(office.name))

  // Crea en la API las oficinas predeterminadas que faltan
  async function handleLoadDefaults() {
    setSaving(true)
    try {
      await Promise.all(misingOffice.map((office) => createOffice(office)))
      Swal.fire("Oficinas cargadas", `Se han creado ${misingOffice.length} Oficinas`, "success")
      loadOffices()
    }
    catch (err) {
      Swal.fire("No se han podido cargar las oficinas", err.message, "error")
    }
    finally {
      setSaving(false)
    }
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    try {
      await createOffice(form)
      Swal.fire('Oficina creada', form.name, 'success')
      setForm(initialForm) // vaciamos el formulario
      loadOffices() // y volvemos a pedir la lista para ver la nueva
    } catch (err) {
      // 409 nombre repetido, 422 faltan nombre o dirección
      Swal.fire('No se ha podido crear la oficina', err.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section>
      <h1 className="mb-4">Oficinas</h1>

      <div className="row g-4">
        {/* ---- Lista de oficinas ---- */}
        <div className="col-lg-8">
          {loading && <Loading text="Cargando oficinas..." />}
          {/* Solo aparece si falta alguna oficina predeterminada */}
          {!loading && misingOffice.length > 0 && (
            <div className="alert alert-info d-flex justify-content-between align-items-center">
              <span>Faltan {misingOffice.length} oficinas predeterminadas de MADBANK.</span>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleLoadDefaults} disabled={saving}>
                Cargar oficinas
              </button>
            </div>
          )}

          <div className="row g-3">
            {offices.map((office) => (
              <div key={office.name} className="col-md-6">
                <div className="card h-100 card-hover">
                  <div className="card-body">
                    <h2 className="h6 card-title">{office.name}</h2>
                    <p className="card-text mb-1">{office.address}</p>
                    {/* phone es opcional: solo se pinta si la oficina lo tiene */}
                    {office.phone && <p className="card-text text-muted small">Tel. {office.phone}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---- Nueva oficina ---- */}
        <div className="col-lg-4">
          <form className="card card-body" onSubmit={handleSubmit}>
            <h2 className="h5 mb-3">Nueva oficina</h2>

            <label htmlFor="name" className="form-label">Nombre *</label>
            <input id="name" name="name" className="form-control mb-3"
              value={form.name} onChange={handleChange} required />

            <label htmlFor="address" className="form-label">Dirección *</label>
            <input id="address" name="address" className="form-control mb-3"
              value={form.address} onChange={handleChange} required />

            <label htmlFor="phone" className="form-label">Teléfono</label>
            <input id="phone" name="phone" type="tel" className="form-control mb-3"
              value={form.phone} onChange={handleChange} />

            <Button type="submit" loading={saving} loadingText="Guardando...">
              Crear oficina
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Offices
