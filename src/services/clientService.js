// Servicio de clientes (en la API: usuarios)
import { request, saveToken, removeToken, getToken } from './api.js'

// POST /register (con body). Crea un cliente nuevo
// clientData = { username, password, name, lastname, email, phone, date }
// date en formato DD/MM/YYYY
export function registerClient(clientData){
    return request('/register', {method:'POST', body: clientData})
}

// POST /login (con body). Si es correcto, guarda el token
export async function loginClient(username,password){
    const data = await request('/login',{method:'POST', body: {username, password}})

    // access_token es el campo del JSON que devuelve POST /login (auth/routes.py)
    saveToken(data.access_token)
    return data
}

export function getProfile(){
    return request('/profile')
}

export function logoutClient(){
    removeToken()
}

export function isLoggedIn(){
    return getToken() !==null
}