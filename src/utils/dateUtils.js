// Funciones de ayuda para convertir fechas entre el formulario y la API
// El input type="date" usa "YYYY-MM-DD" y la API usa "DD/MM/YYYY"
import { format, parse, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

// "2027-01-15" -> "15/01/2027"  (formato "day" de la API)
export function toApiDay(inputDate) {
    return format(parseISO(inputDate), 'dd/MM/yyyy')
}

// "2027-01-15" + "10" -> "15/01/2027 10:00:00"  (formato "date" de la API)
export function toApiDate(inputDate, hour) {
    return `${toApiDay(inputDate)} ${hour}:00:00`
}

// "15/01/2027 10:00:00" -> "viernes, 15 de enero de 2027 · 10:00"  (para mostrar)
export function formatAppointmentDate(apiDate) {
    const date = parse(apiDate, 'dd/MM/yyyy HH:mm:ss', new Date())
    return format(date, "EEEE, d 'de' MMMM 'de' yyyy '·' HH:mm", { locale: es })
}

// "2026-12-05" -> "05/12/2026"  (fechas de los datos simulados)
export function formatShortDate(isoDate) {
    return format(parseISO(isoDate), 'dd/MM/yyyy')
}
