// Página de inicio de sesión
// Envía usuario y contraseña a la API con loginClient().
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { loginClient } from "../services/clientService";

function Login(){
    // Estado del formulario: cada input guarda aquí lo que escribe el usuario.
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    // true mientras esperamos la respuesta de la API (para desactivar el botón).
    const [loading, setLoading] = useState(false)

    // useNavigate nos da una función para cambiar de página desde el código.
    const navigate = useNavigate()

    async function handleSubmit(event){
        event.preventDefault() // evita que el formulario recargue la pagina
        setLoading(true)
        try {
            await loginClient(username, password)
            navigate('/') // login correcto: al inicio
        }
        catch(error){
            Swal.fire("No se ha podido iniciar sesión", error.message,'error')
        }finally{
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

        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  )  
}

export default Login