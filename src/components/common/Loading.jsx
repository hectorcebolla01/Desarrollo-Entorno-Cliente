// Indicador de carga reutilizable: un spinner de Bootstrap y un texto
// Uso: <Loading /> o <Loading text="Cargando oficinas..." />
function Loading({ text = 'Cargando...' }) {
    return (
        <div className="d-flex align-items-center gap-2 text-muted py-3">
            <div className="spinner-border spinner-border-sm" role="status" />
            <span>{text}</span>
        </div>
    )
}

export default Loading
