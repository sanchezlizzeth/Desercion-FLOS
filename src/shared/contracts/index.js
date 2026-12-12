/**
 * Contratos de acceso a datos (Repository).
 * Las pantallas y casos de uso dependen de estas firmas, no de la implementación.
 * Hoy hay una implementación simulada (mock); mañana se puede cambiar por API
 * sin tocar una sola pantalla.
 */

export const repositoryContracts = {
  tutor: {
    getById: ["id"],
    list: [],
    create: ["data"],
    update: ["id", "data"],
    remove: ["id"],
  },
  estudiante: {
    getById: ["id"],
    list: ["filtros"],
    create: ["data"],
    update: ["id", "data"],
    remove: ["id"],
  },
  sesion: {
    login: ["email", "password"],
    logout: [],
    me: [],
  },
};
