/**
 * Botón genérico con variantes, tamaños, estados y carga.
 * Solo recibe datos por propiedades; no conoce el dominio.
 */
export function Button({
  children,
  variant = "primario",
  size = "md",
  disabled = false,
  loading = false,
  onClick,
  type = "button",
  className = "",
  icon,
  iconPosition = "left",
}) {
  const variantes = {
    primario:
      "bg-primary-700 text-white hover:bg-primary-900 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed shadow-sutil",
    secundario:
      "bg-surface text-text-primary border border-border hover:bg-primary-50 hover:text-primary-700 focus-visible:ring-2 focus-visible:ring-primary-600 disabled:opacity-60 disabled:cursor-not-allowed",
    fantasma:
      "text-text-secondary hover:text-primary-700 hover:bg-primary-50 focus-visible:ring-2 focus-visible:ring-primary-600 disabled:opacity-60 disabled:cursor-not-allowed",
    peligro:
      "bg-error-600 text-white hover:bg-error-700 focus-visible:ring-2 focus-visible:ring-error-500 disabled:opacity-60 disabled:cursor-not-allowed",
  };

  const tamaños = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-md ${tamaños[size]} ${variantes[variant]} transition-all duration-200 ${className}`}
      aria-disabled={disabled || loading}
    >
      {loading && (
        <span className="material-symbols text-xs animate-spin">refresh</span>
      )}
      {!loading && icon && iconPosition === "left" && (
        <span className="material-symbols">{icon}</span>
      )}
      {children}
      {!loading && icon && iconPosition === "right" && (
        <span className="material-symbols">{icon}</span>
      )}
    </button>
  );
}

Button.displayName = "Button";
