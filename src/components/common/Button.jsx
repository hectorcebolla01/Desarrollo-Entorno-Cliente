// Botón reutilizable con estado de carga
// Mientras "loading" es true: se desactiva, muestra un spinner y cambia el texto
// Uso: <Button type="submit" loading={saving} loadingText="Guardando...">Crear oficina</Button>
function Button({ children, variant = 'primary', loading = false, loadingText = 'Cargando...', className = '', ...rest }) {
    return (
        <button
            type="button"
            className={`btn btn-${variant} ${className}`}
            disabled={loading}
            {...rest}
        >
            {loading && <span className="spinner-border spinner-border-sm me-2" role="status" />}
            {loading ? loadingText : children}
        </button>
    )
}

export default Button
