/**
 * Avatar con iniciales y color de fondo.
 */
export function Avatar({ nombre, apellido, size = "md", className = "" }) {
  const tamaños = {
    sm: "w-7 h-7 text-xs",
    md: "w-9 h-9 text-sm",
    lg: "w-12 h-12 text-base",
  };
  const iniciales = `${(nombre ?? "")[0]}${apellido ? (apellido ?? "")[0] : ""}`.toUpperCase() || "?";
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-semibold ${tamaños[size]} ${className}`}
    >
      {iniciales}
    </div>
  );
}

Avatar.displayName = "Avatar";
