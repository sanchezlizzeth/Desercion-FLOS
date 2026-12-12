/**
 * Estado de pantalla: cargando (skeleton), vacio o error con reintentar.
 */
export function EstadoPantalla({
  tipo = "cargando",
  titulo,
  descripcion,
  onReintentar,
  reintentarLabel = "Reintentar",
  items = 3,
}) {
  if (tipo === "cargando") {
    return (
      <div className="flex flex-col items-center justify-center py-10 space-y-3">
        {[...Array(items)].map((_, i) => (
          <div key={i} className="w-full h-4 skeleton mb-2" />
        ))}
        <div className="w-2/3 h-4 skeleton" />
      </div>
    );
  }
  if (tipo === "vacio") {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <span className="material-symbols text-4xl text-text-muted mb-3">folder_off</span>
        <h3 className="text-lg font-semibold text-text-primary">{titulo || "No hay información disponible"}</h3>
        {descripcion && <p className="text-text-muted max-w-xs mt-1">{descripcion}</p>}
        {onReintentar && (
          <Button variant="primario" onClick={onReintentar} mt={4}>
            {reintentarLabel}
          </Button>
        )}
      </div>
    );
  }
  if (tipo === "error") {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <span className="material-symbols text-4xl text-error mb-3">error</span>
        <h3 className="text-lg font-semibold text-text-primary">{titulo || "Ocurrió un error"}</h3>
        {descripcion && <p className="text-text-muted max-w-xs mt-1">{descripcion}</p>}
        {onReintentar && (
          <Button variant="primario" onClick={onReintentar}>
            {reintentarLabel}
          </Button>
        )}
      </div>
    );
  }
  return null;
}

EstadoPantalla.displayName = "EstadoPantalla";
