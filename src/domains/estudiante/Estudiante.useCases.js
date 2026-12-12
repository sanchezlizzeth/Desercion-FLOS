/**
 * Casos de uso del estudiante (CRUD completo).
 * Consume el contrato del repositorio y aplica las reglas de negocio.
 */

export const crearCasosDeUsoEstudiante = (repository) => {
  const { getById, list, create, update, remove } = repository.estudiante;

  return {
    async listarEstudiantes(filtros = {}) {
      return await list(filtros);
    },

    async obtenerEstudiante(id) {
      const estudiante = await getById(id);
      if (!estudiante) throw new NotFoundError("Estudiante");
      return estudiante;
    },

    async registrarEstudiante(data) {
      const normalizado = {
        nombre: data.nombre,
        apellido: data.apellido,
        email: data.email,
        fechaNacimiento: data.fechaNacimiento,
        grado: data.grado,
        seccion: data.seccion,
        promedio: data.promedio,
        estado: data.estado || "Activo",
      };
      const { valido, errores } = validarEstudiante(normalizado);
      if (!valido)
        throw new ValidationError(
          "Corrija los errores del formulario",
          errores
        );
      return await create(normalizado);
    },

    async actualizarEstudiante(id, data) {
      const normalizado = {
        nombre: data.nombre,
        apellido: data.apellido,
        email: data.email,
        fechaNacimiento: data.fechaNacimiento,
        grado: data.grado,
        seccion: data.seccion,
        promedio: data.promedio,
        estado: data.estado,
      };
      const { valido, errores } = validarEstudiante(normalizado);
      if (!valido)
        throw new ValidationError(
          "Corrija los errores del formulario",
          errores
        );
      return await update(id, normalizado);
    },

    async eliminarEstudiante(id) {
      const estudiante = await getById(id);
      if (!estudiante) throw new NotFoundError("Estudiante");
      return await remove(id);
    },
  };
};
