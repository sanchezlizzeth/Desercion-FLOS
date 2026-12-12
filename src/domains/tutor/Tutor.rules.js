/**
 * Reglas de campo del tutor (validación del dominio).
 * Devuelve todos los errores a la vez con mensajes claros por campo.
 */

export const validarTutor = (data) => {
  const errores = {};

  const nombre = String(data.nombre ?? "").trim();
  if (!nombre) {
    errores.nombre = "El nombre del tutor es obligatorio.";
  } else if (nombre.length < 3) {
    errores.nombre = "El nombre debe tener al menos 3 caracteres.";
  } else if (nombre.length > 80) {
    errores.nombre = "El nombre no puede exceder los 80 caracteres.";
  }

  const email = String(data.email ?? "").trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    errores.email = "El correo electrónico es obligatorio.";
  } else if (!emailRegex.test(email)) {
    errores.email = "Ingrese un correo electrónico válido.";
  }

  const telefono = String(data.telefono ?? "").trim();
  const telefonoRegex = /^[\d\s\+\-\(\)]{7,15}$/;
  if (!telefono) {
    errores.telefono = "El teléfono es obligatorio.";
  } else if (!telefonoRegex.test(telefono)) {
    errores.telefono = "Ingrese un teléfono válido.";
  }

  const fechaIngreso = String(data.fechaIngreso ?? "");
  if (!fechaIngreso) {
    errores.fechaIngreso = "La fecha de ingreso es obligatoria.";
  }

  return {
    valido: Object.keys(errores).length === 0,
    errores,
  };
};
