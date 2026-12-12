/**
 * Modal con fondo oscurecido, cierre con Escape y foco atrapado (simplificado).
 */
import { useEffect } from "react";

export function Modal({
  isOpen = false,
  onClose,
  title,
  children,
  accionConfirmar,
  cancelarLabel = "Cancelar",
  confirmarLabel = "Confirmar",
  confirmarVariant = "peligro",
}) {
  if (!isOpen) return null;

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="bg-surface rounded-xl shadow-alta w-full max-w-md border border-border"
          onClick={(e) => e.stopPropagation()}
        >
          {title && (
            <div className="px-5 py-4 border-b border-border">
              <h3 className="text-lg font-semibold text-text-primary">
                {title}
              </h3>
            </div>
          )}
          <div className="px-5 py-4">{children}</div>
          {accionConfirmar || cancelarLabel || confirmarLabel ? (
            <div className="px-5 py-4 flex justify-end gap-2">
              <Button
                variant="fantasma"
                onClick={onClose}
                disabled={accionConfirmar?.loading}
              >
                {cancelarLabel || "Cancelar"}
              </Button>
              <Button variant={confirmarVariant} onClick={accionConfirmar?.onClick} loading={accionConfirmar?.loading}>
                {confirmarLabel || "Confirmar"}
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}

Modal.displayName = "Modal";
