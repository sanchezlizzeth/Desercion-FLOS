/**
 * Entidad Estudiante con su función de normalización.
 */
export const EstudianteEntity = {
  campos: [
    "id",
    "nombre",
    "apellido",
    "email",
    "fechaNacimiento",
    "grado",
    "seccion",
    "promedio",
    "estado",
  ],

  normalizar(data = {}) {
    return {
      id: String(data.id ?? ""),
      nombre: String(data.nombre ?? "").trim(),
      apellido: String(data.apellido ?? "").trim(),
      email: String(data.email ?? "").trim().toLowerCase(),
      fechaNacimiento: String(data.fechaNacimiento ?? ""),
      grado: String(data.grado ?? "").trim(),
      seccion: String(data.seccion ?? "").trim(),
      promedio: Number(data.promedio ?? 0),
      estado: String(data.estado ?? "Activo"),
    };
  },

  estaCompleto(estudiante) {
    return Boolean(
      estudiante &&
        estudiante.nombre &&
        estudiante.apellido &&
        estudiante.email &&
        estudiante.grado &&
        estudiante.seccion
    );
  },
};
