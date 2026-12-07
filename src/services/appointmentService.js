// Servicio de citas bancarias (en la API: citas)
// Endpoints: POST /date/create, GET /dates, GET /date/getByUser,
//            POST /date/getByDay, POST /date/delete
import { request } from "./api";

// POST /date/create (con body). Crea una cita en una oficina
// center = nombre exacto de la oficina, date = 'DD/MM/YYYY HH:00:00'
export function createAppointment(center,date){
    return request('/date/create', {method:'POST', body: {center,date}})
}

// GET /dates (sin body). Todas las citas activas de todos los clientes
export function getAllAppointment(){
    return request('/dates')
}

// GET /date/getByUser (sin body). Solo las citas del cliente conectado
export function getMyAppointment(){
    return request("/date/getByUser")
}

// POST /date/getByDay (con body). Citas de un día concreto.
// day = 'DD/MM/YYYY'
export function getAppointmentByDay(day){
    return request("/date/getByDay", {method:'POST', body: {day}})
}

// POST /date/delete (con body). Cancela una cita.
// La API no la borra: la marca como cancelada (cancel = 1)
export function cancelApointment(center,date){
    return request("/date/delete", {method: 'POST', body: {center,date}})
}
