// Página de registro de clientes (fuera del layout, como el login)
// Envía los datos a la API con registerClient() -> POST /register
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import { format, parseISO } from 'date-fns'
import { registerClient } from '../services/clientService.js'

import Button from '../components/common/Button.jsx'

// Valores iniciales del formulario: un campo por cada dato que acepta POST /register
const initialForm = {
    username: '',
    password: '',
    name: '',
    lastname: '',
    email: '',
    phone: '',
    date: '',
}

function Register() {
    // Un solo estado con un objeto para todo el formulario.
    const [form, setForm] = useState(initialForm)
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()


    // Una sola función para todos los inputs: usa el atributo "name" del input
    // para saber qué propiedad del objeto tiene que cambiar.
    function handleChange(event) {
        const { name, value } = event.target
        setForm({ ...form, [name]: value })
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setLoading(true)
        try {
            // La API pide la fecha en DD/MM/YYYY: la convertimos con date-fns.
            const clientData = {
                ...form,
                date: form.date ? format(parseISO(form.date), 'dd/MM/yyyy') : '',
            }
            await registerClient(clientData)
            await Swal.fire('Cuenta creada', 'Ya puedes iniciar sesión', 'success')
            navigate('/login')
        } catch (error) {
            // 409 usuario repetido, 422 faltan campos, 400 fecha mal...
            Swal.fire('No se ha podido crear la cuenta', error.message, 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="container py-5" style={{ maxWidth: '500px' }}>
            <h1 className="text-center mb-4">Hazte cliente de MADBANK</h1>

            <form className="card card-body" onSubmit={handleSubmit}>
                <div className="row g-3">
                    <div className="col-md-6">
                        <label htmlFor="username" className="form-label">Usuario *</label>
                        <input id="username" name="username" className="form-control"
                            value={form.username} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="password" className="form-label">Contraseña *</label>
                        <input id="password" name="password" type="password" className="form-control"
                            value={form.password} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="name" className="form-label">Nombre</label>
                        <input id="name" name="name" className="form-control"
                            value={form.name} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="lastname" className="form-label">Apellidos</label>
                        <input id="lastname" name="lastname" className="form-control"
                            value={form.lastname} onChange={handleChange} />
                    </div>
                    <div className="col-12">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input id="email" name="email" type="email" className="form-control"
                            value={form.email} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="phone" className="form-label">Teléfono</label>
                        <input id="phone" name="phone" type="tel" className="form-control"
                            value={form.phone} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="date" className="form-label">Fecha de nacimiento</label>
                        <input id="date" name="date" type="date" className="form-control"
                            value={form.date} onChange={handleChange} />
                    </div>
                </div>

                <Button type="submit" className="w-100 mt-4" loading={loading} loadingText="Creando cuenta...">
                    Crear cuenta
                </Button>

                <p className="text-center mt-3 mb-0">
                    ¿Ya eres cliente? <Link to="/login">Inicia sesión</Link>
                </p>
            </form>
        </div>
    )
}

export default Register