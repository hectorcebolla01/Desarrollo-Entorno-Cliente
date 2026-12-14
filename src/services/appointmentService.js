// Servicio de citas bancarias (en la API: citas)
// Endpoints: POST /date/create, GET /dates, GET /date/getByUser,
//            POST /date/getByDay, POST /date/delete
import { da } from "date-fns/locale";
import { request } from "./api";


// POST /date/create (con body). Crea una cita en una oficina
// center = nombre exacto de la oficina, date = 'DD/MM/YYYY HH:00:00'
export function createAppointment(center, date) {


    return request('/date/create', { method: 'POST', body: { center, date } })


}
export function ActualAppointment(date) {

    const novaliddate = new Date(date)
    const hoy = new Date()

    return (
        novaliddate.getFullYear() >= hoy.getFullYear() &&
        novaliddate.getMonth() >= hoy.getMonth() &&
        novaliddate.getDay() >= hoy.getDay()
    )
}

// GET /dates (sin body). Todas las citas activas de todos los clientes
export function getAllAppointments() {
    return request('/dates')
}

// GET /date/getByUser (sin body). Solo las citas del cliente conectado
export function getMyAppointments() {
    return request("/date/getByUser")
}

// POST /date/getByDay (con body). Citas de un día concreto.
// day = 'DD/MM/YYYY'
export function getAppointmentsByDay(day) {
    return request("/date/getByDay", { method: 'POST', body: { day } })
}

// POST /date/delete (con body). Cancela una cita.
// La API no la borra: la marca como cancelada (cancel = 1)
export function cancelAppointment(center, date) {
    return request("/date/delete", { method: 'POST', body: { center, date } })
}
