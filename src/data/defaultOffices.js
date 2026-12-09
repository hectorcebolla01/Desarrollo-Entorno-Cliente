// Oficinas predeterminadas de MADBANK.
// OJO: no son datos simulados. Desde la página Oficinas se envían a la API
// (POST /centers) y quedan guardadas en MongoDB como cualquier otra oficina.
// Así, al instalar el proyecto en otro PC, con un clic tenemos oficinas
// reales donde pedir citas (la API solo acepta citas en oficinas que existan).
export const defaultOffices = [
    { name: 'MADBANK Sol', address: 'Puerta del Sol, 1, Madrid', phone: '910000001' },
    { name: 'MADBANK Salamanca', address: 'Calle de Serrano, 45, Madrid', phone: '910000002' },
    { name: 'MADBANK Chamberí', address: 'Calle de Fuencarral, 120, Madrid', phone: '910000003' },
    { name: 'MADBANK Castellana', address: 'Paseo de la Castellana, 200, Madrid', phone: '910000004' },
]
