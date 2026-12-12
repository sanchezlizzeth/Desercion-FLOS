/**
 * Listado de estudiantes con búsqueda, filtros, paginación simple y acciones.
 * Escritorio: tabla. Móvil: lista de tarjetas (componente Table).
 */
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { RUTAS } from "../navigation/routes";
import { useEstudiante } from "../hooks";
import {
  Button,
  Input,
  Card,
  CardHeader,
  CardTitle,
  Table,
  Badge,
  EstadoPantalla,
  Alert,
} from "../design";

export default function EstudiantesList() {
  const {
    datos,
    cargando,
    error,
    listar,
    eliminar,
    recargar,
  } = useEstudiante();
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState("");
  const [filtroGrado, setFiltroGrado] = useState("");
  const [filtroSeccion, setFiltroSeccion] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");
  const [alerta, setAlerta] = useState(null);

  useEffect(() => {
    listar({ busqueda, grado: filtroGrado, seccion: filtroSeccion, estado: filtroEstado });
  }, [listar, busqueda, filtroGrado, filtroSeccion, filtroEstado]);

  const columnas = [
    { key: "nombre", label: "Nombre", render: (e) => `${e.nombre} ${e.apellido}` },
    { key: "email", label: "Correo" },
    { key: "grado", label: "Grado", render: (e) => `${e.grado} - ${e.seccion}` },
    { key: "promedio", label: "Promedio", render: (e) => e.promedio.toFixed(1) },
    { key: "estado", label: "Estado", render: (e) => <Badge variant={e.estado === "Activo" ? "exito" : "advertencia"}>{e.estado}</Badge> },
  ];

  const grados = [...new Set(datos.map((d) => d.grado))];
  const secciones = [...new Set(datos.map((d) => d.seccion))];

  const manejarEliminar = async (id) => {
    if (!window.confirm("¿Está seguro de que desea eliminar este estudiante?")) return;
    const resultado = await eliminar(id);
    if (resultado.ok) {
      setAlerta({ tipo: "exito", mensaje: "Estudiante eliminado correctamente." });
    } else {
      setAlerta({ tipo: "error", mensaje: "No se pudo eliminar el estudiante." });
    }
    setTimeout(() => setAlerta(null), 4000);
  };

  if (cargando) return <EstadoPantalla tipo="cargando" items={5} />;
  if (error) return <EstadoPantalla tipo="error" titulo="No se pudieron cargar los estudiantes" onReintentar={recargar} />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Mis Estudiantes</h2>
          <p className="text-text-secondary">Lista de {datos.length} estudiantes registrados.</p>
        </div>
        <Button
          variant="primario"
          onClick={() => navigate(RUTAS.ESTUDIANTES_CREAR)}
        >
          Nuevo estudiante
        </Button>
      </div>

      {alerta && (
        <Alert tipo={alerta.tipo} mensaje={alerta.mensaje} dismissible onDismiss={() => setAlerta(null)} />
      )}

      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Input
              id="busqueda"
              label="Buscar por nombre, correo o grado"
              placeholder="Buscar..."
              value={busqueda}
              onChange={(v) => setBusqueda(v)}
              className="w-full sm:w-64"
            />
            <Input
              id="grado"
              label="Grado"
              value={filtroGrado}
              onChange={(v) => setFiltroGrado(v)}
              className="w-full sm:w-40"
            />
            <Input
              id="seccion"
              label="Sección"
              value={filtroSeccion}
              onChange={(v) => setFiltroSeccion(v)}
              className="w-full sm:w-40"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md border border-border bg-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary-600"
            >
              <option value="">Todos los estados</option>
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>
            <Button variant="secundario" size="sm" onClick={recargar}>
              <span className="material-symbols text-sm">refresh</span>
            </Button>
          </div>
        </CardHeader>
        <div className="p-4">
          {datos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <span className="material-symbols text-4xl text-text-muted mb-3">people_off</span>
              <h3 className="text-lg font-semibold text-text-primary">No hay estudiantes</h3>
              <p className="text-text-muted max-w-xs mt-2">
                No se encontraron estudiantes con los filtros aplicados.
              </p>
              <Button variant="primario" mt={4} onClick={() => navigate(RUTAS.ESTUDIANTES_CREAR)}>
                Agregar estudiante
              </Button>
            </div>
          ) : (
            <Table
              columnas={columnas}
              datos={datos}
              renderFila={(e) => (
                <div className="flex gap-2">
                  <Button
                    variant="fantasma"
                    size="sm"
                    onClick={() => navigate(RUTAS.ESTUDIANTES_DETALLE.replace(":id", e.id))}
                    icon="visibility"
                    iconPosition="left"
                  />
                  <Button
                    variant="fantasma"
                    size="sm"
                    onClick={() => navigate(RUTAS.ESTUDIANTES_EDITAR.replace(":id", e.id))}
                    icon="edit"
                    iconPosition="left"
                  />
                  <Button
                    variant="peligro"
                    size="sm"
                    onClick={() => manejarEliminar(e.id)}
                    icon="delete"
                    iconPosition="left"
                  />
                </div>
              )}
            />
          )}
        </div>
      </Card>
    </div>
  );
}
