// Página de inicio de sesión
// Envía usuario y contraseña a la API con loginClient().
import { useState } from "react";
import { Link, Navigate, useNavigate } from 'react-router-dom'
import Swal from "sweetalert2";
import { loginClient, isLoggedIn } from "../services/clientService";

import Button from '../components/common/Button.jsx'

function Login() {
    // Estado del formulario: cada input guarda aquí lo que escribe el usuario.
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    // true mientras esperamos la respuesta de la API (para desactivar el botón).
    const [loading, setLoading] = useState(false)

    // useNavigate nos da una función para cambiar de página desde el código.
    const navigate = useNavigate()

    // Si ya hay sesión, no tiene sentido mostrar el login: vamos al inicio.
    // (Va después de los hooks: los hooks siempre se llaman en el mismo orden.)
    if (isLoggedIn()) {
        return <Navigate to="/" replace />
    }

    async function handleSubmit(event) {
        event.preventDefault() // evita que el formulario recargue la pagina
        setLoading(true)
        try {
            await loginClient(username, password)
            navigate('/') // login correcto: al inicio
        }
        catch (error) {
            Swal.fire("No se ha podido iniciar sesión", error.message, 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="container py-5" style={{ maxWidth: '400px' }}>
            <h1 className="text-center mb-4">MADBANK</h1>

            <form className="card card-body" onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="username" className="form-label">Usuario</label>
                    <input
                        id="username"
                        className="form-control"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </div>

                <Button type="submit" className="w-100" loading={loading} loadingText="Entrando...">
                    Entrar
                </Button>

                <p className="text-center mt-3 mb-0">
                    ¿Aún no eres cliente? <Link to="/register">Regístrate</Link>
                </p>
            </form>
        </div>
    )
}

export default Login