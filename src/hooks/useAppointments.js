// Hook personalizado: carga las citas del cliente conectado (GET /date/getByUser)
// y devuelve la lista, si está cargando, el error y una función para recargar
import { useState, useEffect } from 'react'
import { getMyAppointments } from '../services/appointmentService.js'

export function useAppointments() {
    const [appointments, setAppointments] = useState([])
    const [loading, setLoading] = useState(true) // true: al entrar ya estamos cargando
    const [error, setError] = useState('')

    // Pide las citas a la API y guarda el resultado (o el error) en el estado.
    function loadAppointments() {
        return getMyAppointments()
            .then((data) => {
                setAppointments(data)
                setError('')
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false))
    }

    // useEffect con [] se ejecuta UNA vez, cuando el componente aparece en pantalla.
    useEffect(() => {
        loadAppointments()
    }, [])

    return { appointments, loading, error, reload: loadAppointments }
}