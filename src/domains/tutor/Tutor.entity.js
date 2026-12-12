/**
 * Entidad Tutor con su función de normalización.
 */
export const TutorEntity = {
  campos: ["id", "nombre", "email", "telefono", "rol", "fechaIngreso"],

  normalizar(data = {}) {
    return {
      id: String(data.id ?? ""),
      nombre: String(data.nombre ?? "").trim(),
      email: String(data.email ?? "").trim().toLowerCase(),
      telefono: String(data.telefono ?? "").trim(),
      rol: String(data.rol ?? "Tutor"),
      fechaIngreso: String(data.fechaIngreso ?? ""),
    };
  },

  estaCompleto(tutor) {
    return Boolean(
      tutor &&
        tutor.nombre &&
        tutor.email &&
        tutor.telefono &&
        tutor.fechaIngreso
    );
  },
};
