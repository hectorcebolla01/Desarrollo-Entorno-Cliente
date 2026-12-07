// Formatea un número como euros al estilo español: 12345.5 -> "12.345,50 €"
// Usa Intl.NumberFormat, que viene con JavaScript (no hace falta ninguna librería).
const euroFormatter = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

export function formatMoney(amount) {
  return euroFormatter.format(amount)
}
