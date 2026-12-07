// Servicio de oficinas (en la API: centros)
// Endpoints: GET /centers, POST /centers
import { request } from "./api";

// GET /centers (sin body, necesita token). Lista todas las oficinas
export function getOffices(){
    return request('/centers')
}

// POST /centers (con body, necesita token). Crea una oficina nueva
// office = { name, address, phone }  (name y address son obligatorios)
export function createOffice(office){
    return request('/centers', {method:'POST', body:office})
}