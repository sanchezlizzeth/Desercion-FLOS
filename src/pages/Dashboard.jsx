/**
 * Panel principal (Dashboard) - solo rol Tutor.
 */
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { RUTAS } from "../navigation/routes";
import {
  Card,
  CardHeader,
  CardTitle,
  Badge,
  Button,
  Avatar,
  Alert,
} from "../design";

// Íconos SVG inline
const IconoEstudiantes = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
    />
  </svg>
);

const IconoTutor = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  </svg>
);

const MENU = [
  {
    label: "Mis Estudiantes",
    subtitulo: "Gestione la lista de estudiantes de su curso.",
    icono: IconoEstudiantes,
    ruta: RUTAS.ESTUDIANTES,
    btnLabel: "Ver lista",
    btnVariant: "primario",
  },
  {
    label: "Mi Perfil",
    subtitulo: "Consulte y actualice sus datos de tutor.",
    icono: IconoTutor,
    ruta: RUTAS.TUTOR,
    btnLabel: "Editar",
    btnVariant: "secundario",
  },
];

export default function Dashboard() {
  const { usuario, rol } = useAuth();
  const navigate = useNavigate();

  const irARuta = (ruta) => {
    if (ruta) navigate(ruta);
  };

  const iniciales = (usuario?.nombre ?? "U")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const metricas = [
    { label: "Tutor", valor: usuario?.nombre ?? "—", color: "informacion" },
    { label: "Rol", valor: "Tutor", color: "neutro" },
    { label: "Estado", valor: "Conectado", color: "exito" },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Barra lateral fija */}
      <aside className="w-72 bg-surface border-r border-border flex flex-col shadow-sutil z-20">
        <div className="flex items-center justify-between h-16 px-6 border-b border-border bg-white">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-primary-700 flex items-center justify-center text-white text-xs font-bold shadow-sm">
              <span className="material-symbols text-xs">school</span>
            </div>
            <span className="font-bold text-primary-700 text-sm tracking-tight uppercase">
              SIS
            </span>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-xs font-bold shadow-sm border border-primary/200">
            {iniciales}
          </div>
        </div>

        <div className="px-4 py-4 space-y-0.5">
          <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider px-3 mb-2">
            Navegación
          </p>
          {MENU.map((item) => (
            <button
              key={item.label}
              onClick={() => irARuta(item.ruta)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-primary-50 hover:text-primary-700 text-text-secondary"
            >
              <span className="w-5 text-center">{item.icono && React.createElement(item.icono)}</span>
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-auto px-4 py-4 border-t border-border">
          <div className="flex items-center gap-3 px-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-xs font-bold shadow-sm border border-primary/200">
              {iniciales}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">
                {usuario?.nombre ?? "Usuario"}
              </p>
              <p className="text-xs text-text-muted truncate capitalize">{rol}</p>
            </div>
            <Button
              variant="peligro"
              size="sm"
              onClick={() => irARuta(RUTAS.LOGIN)}
              className="w-9 h-9 p-0 flex items-center justify-center"
              icon="logout"
              iconPosition="left"
            />
          </div>
          <Button variant="fantasma" size="sm" className="w-full justify-start" icon="settings" iconPosition="left">
            Configuración
          </Button>
        </div>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 overflow-y-auto bg-background p-6 sm:p-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-text-primary tracking-tight">
              Bienvenido, {usuario?.nombre}
            </h1>
            <p className="mt-2 text-text-secondary">
              Aquí tiene un resumen de su sesión y acceso rápido.
            </p>
          </div>

          {/* Métricas */}
          <div className="grid gap-5 sm:grid-cols-3 mb-8">
            {metricas.map((m) => (
              <Card key={m.label} padding="amplio">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
                      {m.label}
                    </p>
                    <p className="mt-1.5 text-2xl font-bold text-text-primary">
                      {m.valor}
                    </p>
                  </div>
                  <Badge variant={m.color}>
                    {m.valor === "Conectado" ? "Activo" : m.label}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>

          {/* Tarjetas de acceso rápido */}
          <div className="grid gap-5 sm:grid-cols-3">
            {MENU.map((t) => (
              <Card
                key={t.label}
                padding="amplio"
                className="hover:shadow-media transition-shadow cursor-pointer group border-b-2 border-transparent hover:border-primary-200"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary-50 text-primary-700 font-semibold text-lg group-hover:bg-primary-100 transition-colors">
                      {t.icono && React.createElement(t.icono)}
                    </div>
                    <div>
                      <CardTitle>{t.label}</CardTitle>
                      <p className="text-text-muted text-sm">{t.subtitulo}</p>
                    </div>
                  </div>
                  {t.btnLabel && (
                    <Button
                      variant={t.btnVariant}
                      size="sm"
                      onClick={() => irARuta(t.ruta)}
                    >
                      {t.btnLabel}
                    </Button>
                  )}
                </CardHeader>
              </Card>
            ))}
          </div>

          <Alert
            tipo="informacion"
            mensaje="Los datos son de demostración y se guardan en el navegador durante la sesión."
            dismissible
          />
        </div>
      </main>
    </div>
  );
}