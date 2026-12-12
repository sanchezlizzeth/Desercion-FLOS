/**
 * Insignia (badge) con colores semánticos y estados.
 */
export function Badge({ children, variant = "neutral", className = "" }) {
  const variantes = {
    exito: "bg-success-bg text-success border border-success/20",
    advertencia: "bg-warning-bg text-warning border border-warning/20",
    error: "bg-error-bg text-error border border-error/20",
    informacion: "bg-info-bg text-primary-700 border border-primary/20",
    neutro: "bg-primary-50 text-primary-700 border border-primary/100",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border ${variantes[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

Badge.displayName = "Badge";
