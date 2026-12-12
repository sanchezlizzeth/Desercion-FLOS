/**
 * Reglas de campo del estudiante (validación del dominio).
 * Devuelve todos los errores a la vez con mensajes claros por campo.
 */

export const validarEstudiante = (data) => {
  const errores = {};

  const nombre = String(data.nombre ?? "").trim();
  if (!nombre) {
    errores.nombre = "El nombre es obligatorio.";
  } else if (nombre.length < 2) {
    errores.nombre = "El nombre debe tener al menos 2 caracteres.";
  } else if (nombre.length > 60) {
    errores.nombre = "El nombre no puede exceder los 60 caracteres.";
  }

  const apellido = String(data.apellido ?? "").trim();
  if (!apellido) {
    errores.apellido = "El apellido es obligatorio.";
  } else if (apellido.length < 2) {
    errores.apellido = "El apellido debe tener al menos 2 caracteres.";
  } else if (apellido.length > 60) {
    errores.apellido = "El apellido no puede exceder los 60 caracteres.";
  }

  const email = String(data.email ?? "").trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    errores.email = "El correo electrónico es obligatorio.";
  } else if (!emailRegex.test(email)) {
    errores.email = "Ingrese un correo electrónico válido.";
  }

  const fechaNacimiento = String(data.fechaNacimiento ?? "");
  if (!fechaNacimiento) {
    errores.fechaNacimiento = "La fecha de nacimiento es obligatoria.";
  }

  const grado = String(data.grado ?? "").trim();
  if (!grado) {
    errores.grado = "El grado es obligatorio.";
  }

  const seccion = String(data.seccion ?? "").trim();
  if (!seccion) {
    errores.seccion = "La sección es obligatoria.";
  }

  const promedio = Number(data.promedio ?? 0);
  if (Number.isNaN(promedio) || promedio < 0 || promedio > 20) {
    errores.promedio = "El promedio debe estar entre 0 y 20.";
  }

  return {
    valido: Object.keys(errores).length === 0,
    errores,
  };
};
