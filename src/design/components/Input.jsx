/**
 * Campo de texto con etiqueta, ayuda, mensaje de error y estados.
 * Soporta texto, correo, contraseña (mostrar/ocultar), número, área de texto.
 */
import { useState } from "react";

export function Input({
  id,
  label,
  type = "text",
  value = "",
  placeholder = "",
  error,
  helper,
  disabled = false,
  required = false,
  onChange,
  showPassword = false,
  rows,
}) {
  const [visible, setVisible] = useState(false);
  const esContraseña = type === "password" && showPassword;
  const tipoReal = esContraseña ? (visible ? "text" : "password") : type;

  return (
    <div className="space-y-1.5 w-full">
      <label
        htmlFor={id}
        className="text-sm font-semibold text-text-primary flex items-center gap-1"
      >
        {label}
        {required && <span className="text-error">*</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          type={tipoReal}
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`w-full px-3 py-2.5 rounded-md border transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-border-focus disabled:bg-primary-50 disabled:cursor-not-allowed ${
            error ? "border-error focus:ring-error" : "border-border"
          }`}
        />
        {esContraseña && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary p-1"
            aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            <span className="material-symbols text-sm">
              {visible ? "visibility_off" : "visibility"}
            </span>
          </button>
        )}
      </div>
      {error && (
        <p className="text-sm text-error" role="alert" id={`${id}-error`}>
          {error}
        </p>
      )}
      {!error && helper && (
        <p className="text-xs text-text-muted">{helper}</p>
      )}
    </div>
  );
}

Input.displayName = "Input";
