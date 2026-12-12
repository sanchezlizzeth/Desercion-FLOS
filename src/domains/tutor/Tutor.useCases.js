/**
 * Casos de uso del tutor.
 * Consume el contrato del repositorio y aplica las reglas de negocio.
 */

export const crearCasosDeUsoTutor = (repository) => {
  const { getById, create, update, remove, list } = repository.tutor;

  return {
    async obtenerTutor(id) {
      const tutor = await getById(id);
      if (!tutor) throw new NotFoundError("Tutor");
      return tutor;
    },

    async listarTutores() {
      return await list();
    },

    async registrarTutor(data) {
      const normalizado = {
        nombre: data.nombre,
        email: data.email,
        telefono: data.telefono,
        fechaIngreso: data.fechaIngreso,
      };
      const { valido, errores } = validarTutor(normalizado);
      if (!valido) throw new ValidationError("Corrija los errores del formulario", errores);
      const existente = await getById(normalizado.email);
      if (existente) throw new DuplicateError("tutor");
      return await create(normalizado);
    },

    async actualizarTutor(id, data) {
      const normalizado = {
        nombre: data.nombre,
        email: data.email,
        telefono: data.telefono,
        fechaIngreso: data.fechaIngreso,
      };
      const { valido, errores } = validarTutor(normalizado);
      if (!valido) throw new ValidationError("Corrija los errores del formulario", errores);
      return await update(id, normalizado);
    },

    async eliminarTutor(id) {
      const tutor = await getById(id);
      if (!tutor) throw new NotFoundError("Tutor");
      return await remove(id);
    },
  };
};
