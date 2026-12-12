/**
 * Página de detalle de un estudiante con acción de eliminar.
 */
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { RUTAS } from "../navigation/routes";
import { useEstudiante } from "../hooks";
import {
  Card,
  CardHeader,
  CardTitle,
  Button,
  Avatar,
  Badge,
  EstadoPantalla,
  Alert,
} from "../design";

export default function EstudianteDetail() {
  const { obtener, eliminar, cargando, error } = useEstudiante();
  const navigate = useNavigate();
  const { id } = useParams();
  const [estudiante, setEstudiante] = useState(null);
  const [confirmando, setConfirmando] = useState(false);
  const [alerta, setAlerta] = useState(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const est = await obtener(id);
      setEstudiante(est);
    })();
  }, [obtener, id]);

  const manejarEliminar = async () => {
    setConfirmando(true);
    try {
      const resultado = await eliminar(id);
      if (resultado.ok) {
        setAlerta({ tipo: "exito", mensaje: "Estudiante eliminado correctamente." });
        setTimeout(() => navigate(RUTAS.ESTUDIANTES), 1500);
      } else {
        setAlerta({ tipo: "error", mensaje: "No se pudo eliminar el estudiante." });
      }
    } finally {
      setConfirmando(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">Detalle del Estudiante</h2>
        <p className="text-text-secondary">Información completa del registro.</p>
      </div>

      {cargando ? (
        <EstadoPantalla tipo="cargando" items={6} />
      ) : !estudiante ? (
        <EstadoPantalla tipo="error" titulo="Estudiante no encontrado" onReintentar={() => navigate(RUTAS.ESTUDIANTES)} />
      ) : (
        <>
          {alerta && <Alert tipo={alerta.tipo} mensaje={alerta.mensaje} dismissible onDismiss={() => setAlerta(null)} />}
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-4">
                <Avatar nombre={estudiante.nombre} apellido={estudiante.apellido} size="lg" />
                <div>
                  <CardTitle>{`${estudiante.nombre} ${estudiante.apellido}`}</CardTitle>
                  <p className="text-text-muted text-sm">{estudiante.email}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="secundario" onClick={() => navigate(RUTAS.ESTUDIANTES_EDITAR.replace(":id", id))}>
                  Editar
                </Button>
                <Button variant="peligro" onClick={() => setConfirmando(true)}>
                  Eliminar
                </Button>
              </div>
            </CardHeader>
            <div className="p-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-surface border border-border rounded-lg p-4">
                <p className="text-xs text-text-muted uppercase tracking-wider">Grado y Sección</p>
                <p className="text-lg font-semibold text-text-primary">
                  {estudiante.grado} - {estudiante.seccion}
                </p>
              </div>
              <div className="bg-surface border border-border rounded-lg p-4">
                <p className="text-xs text-text-muted uppercase tracking-wider">Promedio</p>
                <p className="text-lg font-semibold text-text-primary">
                  {estudiante.promedio.toFixed(1)} / 20
                </p>
              </div>
              <div className="bg-surface border border-border rounded-lg p-4">
                <p className="text-xs text-text-muted uppercase tracking-wider">Fecha de nacimiento</p>
                <p className="text-lg font-semibold text-text-primary">
                  {estudiante.fechaNacimiento}
                </p>
              </div>
              <div className="bg-surface border border-border rounded-lg p-4">
                <p className="text-xs text-text-muted uppercase tracking-wider">Estado</p>
                <Badge variant={estudiante.estado === "Activo" ? "exito" : "advertencia"}>
                  {estudiante.estado}
                </Badge>
              </div>
            </div>
          </Card>

          <ModalConfirm
            isOpen={confirmando}
            onClose={() => setConfirmando(false)}
            estudiante={estudiante}
            onConfirmar={manejarEliminar}
          />

          <div className="text-center">
            <Button variant="fantasma" onClick={() => navigate(RUTAS.ESTUDIANTES)}>
              <span className="material-symbols text-sm mr-2">arrow_back</span> Volver a la lista
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

function ModalConfirm({ isOpen, onClose, estudiante, onConfirmar }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-surface rounded-xl shadow-alta w-full max-w-md border border-border p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-semibold text-text-primary mb-2">¿Eliminar estudiante?</h3>
        <p className="text-text-secondary mb-6">
          Se eliminará a <strong>{`${estudiante.nombre} ${estudiante.apellido}`}</strong>. Esta acción no se puede deshacer.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="fantasma" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="peligro" onClick={onConfirmar}>
            Sí, eliminar
          </Button>
        </div>
      </div>
    </div>
  );
}
