/**
 * Tarjeta genérica con variantes: base, con acciones y metrica.
 */
export function Card({ children, className = "", padding = "normal" }) {
  const paddings = {
    normal: "p-5",
    compact: "p-3",
    amplio: "p-7",
  };
  return (
    <div
      className={`bg-surface border border-border rounded-xl shadow-sutil ${paddings[padding]} ${className}`}
    >
      {children}
    </div>
  );
}

Card.displayName = "Card";

export function CardHeader({ children, className = "" }) {
  return (
    <div className={`mb-4 ${className}`}>{children}</div>
  );
}

CardHeader.displayName = "CardHeader";

export function CardTitle({ children, className = "" }) {
  return (
    <h3 className={`text-lg font-semibold text-text-primary ${className}`}>
      {children}
    </h3>
  );
}

CardTitle.displayName = "CardTitle";

export function CardActions({ children, className = "" }) {
  return (
    <div className={`flex items-center gap-2 pt-3 ${className}`}>{children}</div>
  );
}

CardActions.displayName = "CardActions";
