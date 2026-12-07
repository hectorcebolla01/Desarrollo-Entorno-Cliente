const API_URL = "http://localhost:5000"
const TOKEN_KEY = "madbank_token"

export function getToken() {
    return localStorage.getItem(TOKEN_KEY)
}

export function saveToken(token) {
    localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken() {
    localStorage.removeItem(TOKEN_KEY)
}

export async function request(path, { method = "GET", body } = {}) {
    const headers = {}

    if (body !== undefined) {
        headers['Content-Type'] = 'application/json'
    }

    const token = getToken()
    if (token) {
        headers.Authorization = `Bearer ${token}`
    }

    let response
    try {
        response = await fetch(`${API_URL}${path}`, {
            method,
            headers,
            body: body !== undefined ? JSON.stringify(body) : undefined,
        })
    } catch {
        // fetch solo falla aquí si no hay conexión
        throw new Error('No se puede conectar con el servidor. ¿Está arrancada la API?')
    }

    // Si la respuesta no es JSON , data queda en null
    const data = await response.json().catch(() => null)

    if (!response.ok) {
        // Los errores del token (falta, caducado o inválido) vienen con la clave "msg":
        // en ese caso el token ya no sirve y lo borramos.
        if (data?.msg) {
            removeToken()
            window.location.href = '/login'
        }
        const error = new Error(data?.error || data?.msg || `Error ${response.status}`)
        error.status = response.status
        throw error
    }

    return data
}