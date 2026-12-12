/**
 * Alerta / toast con colores semánticos.
 */
export function Alert({
  tipo = "informacion",
  mensaje,
  titulo,
  dismissible = false,
  onDismiss,
  className = "",
}) {
  const estilos = {
    exito: "bg-success-bg border-success/30 text-success dark:text-success",
    advertencia: "bg-warning-bg border-warning/30 text-warning",
    error: "bg-error-bg border-error/30 text-error",
    informacion: "bg-info-bg border-primary/30 text-primary-700",
  };
  const iconos = {
    exito: "check_circle",
    advertencia: "warning",
    error: "error",
    informacion: "info",
  };

  return (
    <div
      className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm ${estilos[tipo]} border ${className}`}
      role="alert"
    >
      <span className="material-symbols mt-0.5 shrink-0">{iconos[tipo]}</span>
      <div>
        {titulo && (
          <div className="font-semibold mb-0.5">{titulo}</div>
        )}
        <div>{mensaje}</div>
      </div>
      {dismissible && (
        <button
          type="button"
          onClick={onDismiss}
          className="ml-auto mt-1 text-text-muted hover:text-text-primary p-1"
          aria-label="Cerrar alerta"
        >
          <span className="material-symbols text-sm">close</span>
        </button>
      )}
    </div>
  );
}

Alert.displayName = "Alert";
