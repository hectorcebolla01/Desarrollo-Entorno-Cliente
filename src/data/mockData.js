// DATOS SIMULADOS de MADBANK.
// La API Flask no tiene nada de dinero (solo usuarios, centros y citas), así que
// cuentas, tarjetas y movimientos son datos de ejemplo fijos. NO vienen de la API.

export const accounts = [
  { id: 1, type: 'Cuenta corriente', number: 'ES12 3456 7890 1234 5678 9012', balance: 2450.75 },
  { id: 2, type: 'Cuenta ahorro', number: 'ES98 7654 3210 9876 5432 1098', balance: 8200.0 },
  { id: 3, type: 'Cuenta nómina', number: 'ES55 1111 2222 3333 4444 5555', balance: 1320.4 },
]

export const cards = [
  { id: 1, type: 'Débito', lastDigits: '4821', holder: 'Titular MADBANK', status: 'Activa' },
  { id: 2, type: 'Crédito', lastDigits: '9034', holder: 'Titular MADBANK', status: 'Activa' },
  { id: 3, type: 'Prepago', lastDigits: '1177', holder: 'Titular MADBANK', status: 'Bloqueada' },
]

// amount positivo = ingreso, negativo = gasto. date en formato ISO (YYYY-MM-DD).
export const transactions = [
  { id: 1, date: '2026-12-05', concept: 'Nómina diciembre', category: 'Nómina', amount: 1850.0 },
  { id: 2, date: '2026-12-04', concept: 'Supermercado', category: 'Alimentación', amount: -86.4 },
  { id: 3, date: '2026-12-03', concept: 'Recibo de la luz', category: 'Hogar', amount: -54.2 },
  { id: 4, date: '2026-12-02', concept: 'Abono metro', category: 'Transporte', amount: -20.0 },
  { id: 5, date: '2026-12-01', concept: 'Alquiler', category: 'Hogar', amount: -650.0 },
  { id: 6, date: '2026-11-29', concept: 'Restaurante', category: 'Ocio', amount: -38.5 },
  { id: 7, date: '2026-11-27', concept: 'Bizum de Ana', category: 'Transferencias', amount: 25.0 },
  { id: 8, date: '2026-11-25', concept: 'Gimnasio', category: 'Salud', amount: -35.0 },
  { id: 9, date: '2026-11-22', concept: 'Venta segunda mano', category: 'Otros', amount: 60.0 },
  { id: 10, date: '2026-11-20', concept: 'Gasolina', category: 'Transporte', amount: -55.3 },
]