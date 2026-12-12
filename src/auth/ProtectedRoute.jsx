/**
 * Guardia de rutas: bloquea acceso privado según sesión y rol.
 */
import { useAuth } from "../auth/AuthContext";
import { Navigate } from "react-router-dom";

export function ProtectedRoute({ children, roles = [] }) {
  const { estaAutenticado, cargando, rol } = useAuth();

  if (cargando) {
    return null; // se podría mostrar un esqueleto aquí
  }

  if (!estaAutenticado) {
    return <Navigate to="/login" replace state={{ from: window.location.pathname }} />;
  }

  if (roles.length && !roles.includes(rol)) {
    return <Navigate to="/acceso-denegado" replace />;
  }

  return children;
}
