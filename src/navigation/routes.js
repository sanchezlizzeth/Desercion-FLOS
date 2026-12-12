/**
 * Mapa de rutas: una ruta con nombre claro para cada pantalla.
 * Todas las rutas en minúsculas y un solo idioma (español).
 */
export const RUTAS = {
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  TUTOR: "/tutor",
  ESTUDIANTES: "/estudiantes",
  ESTUDIANTES_CREAR: "/estudiantes/crear",
  ESTUDIANTES_EDITAR: "/estudiantes/editar/:id",
  ESTUDIANTES_DETALLE: "/estudiantes/:id",
  ACCESO_DENEGADO: "/acceso-denegado",
  NOT_FOUND: "*",
};

export default RUTAS;
