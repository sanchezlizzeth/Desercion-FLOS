/**
 * Layout autenticado: menú lateral, barra superior y contenido.
 * Responsive: menú colapsable en móviles.
 */
import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { RUTAS } from "../routes";
import { useAuth } from "../../auth/AuthContext";
import { Button, Avatar } from "../../design";

const MENU = [
  { ruta: RUTAS.DASHBOARD, label: "Panel", icono: "dashboard" },
  { ruta: RUTAS.TUTOR, label: "Mi Perfil", icono: "person" },
  { ruta: RUTAS.ESTUDIANTES, label: "Estudiantes", icono: "people" },
];

export default function AppLayout({ children }) {
  const { usuario, logout, rol } = useAuth();
  const [abierto, setAbierto] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const esActivo = (ruta) => location.pathname === ruta;

  return (
    <div className="min-h-screen bg-background">
      {/* Menú lateral */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-surface border-r border-border transform transition-transform duration-300 ${
          abierto ? "translate-x-0" : "-translate-x-full"
        } sm:translate-x-0 sm:static sm:border-0`}
      >
        <div className="flex items-center justify-between h-14 px-4 border-b border-border">
          <div className="flex items-center gap-2">
            <span className="material-symbols text-primary-700 text-xl">school</span>
            <span className="font-bold text-primary-700 text-sm tracking-tight">SIS</span>
          </div>
          <button
            type="button"
            onClick={() => setAbierto(false)}
            className="sm:hidden p-1 text-text-muted hover:text-text-primary"
            aria-label="Cerrar menú"
          >
            <span className="material-symbols">close</span>
          </button>
        </div>
        <nav className="p-3 space-y-1">
          {MENU.map((item) => {
            const activo = esActivo(item.ruta);
            const permiso = item.ruta === RUTAS.TUTOR ? ["tutor", "admin"] : ["tutor", "admin"];
            if (!permiso.includes(rol)) return null;
            return (
              <NavLink
                key={item.ruta}
                to={item.ruta}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary-600 text-white shadow-sutil"
                      : "text-text-secondary hover:bg-primary-50 hover:text-primary-700"
                  }`
                }
                onClick={() => setAbierto(false)}
              >
                <span className="material-symbols text-sm">{item.icono}</span>
                {item.label}
              </NavLink>
            );
          })}
        </nav>
        <div className="mt-auto p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-3">
            <Avatar
              nombre={usuario?.nombre ?? ""}
              apellido=""
              size="md"
              className="bg-primary-100 text-primary-700"
            />
            <div>
              <div className="text-sm font-medium text-text-primary">{usuario?.nombre ?? "Usuario"}</div>
              <div className="text-xs text-text-muted capitalize">{rol}</div>
            </div>
          </div>
          <Button
            variant="peligro"
            size="sm"
            onClick={logout}
            className="w-full"
            icon="logout"
            iconPosition="left"
          >
            Cerrar sesión
          </Button>
        </div>
      </aside>

      {/* Overlay móvil */}
      {abierto && (
        <div
          className="fixed inset-0 bg-black/40 z-30 sm:hidden"
          onClick={() => setAbierto(false)}
          aria-hidden="true"
        />
      )}

      {/* Contenido principal */}
      <div className={`sm:ml-64 min-h-screen`}>
        <TopBar usuario={usuario} abrirMenu={() => setAbierto(true)} />
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}

export function TopBar({ usuario, abrirMenu }) {
  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-border flex items-center justify-between px-4 py-3 sm:px-6">
      <button
        type="button"
        onClick={abrirMenu}
        className="sm:hidden p-2 text-text-muted hover:text-text-primary"
        aria-label="Abrir menú"
      >
        <span className="material-symbols">menu</span>
      </button>
      <div className="flex items-center gap-3 text-sm font-medium text-text-primary hidden sm:flex">
        <span className="material-symbols text-primary-700 text-xs">school</span>
        Sistema de Gestión Académica
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden sm:inline text-xs text-text-muted">
          {usuario?.email}
        </span>
        <Avatar nombre={usuario?.nombre ?? ""} apellido="" size="sm" />
      </div>
    </header>
  );
}
