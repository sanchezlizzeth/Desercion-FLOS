/**
 * Página para crear un estudiante.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { RUTAS } from "../navigation/routes";
import { useEstudiante } from "../hooks";
import {
  Card,
  CardHeader,
  CardTitle,
  CardActions,
  Button,
  Input,
  Alert,
  EstadoPantalla,
} from "../design";

export default function EstudianteCreate() {
  const { crear, cargando, error } = useEstudiante();
  const navigate = useNavigate();
  const [formError, setFormError] = useState({});
  const [alerta, setAlerta] = useState(null);

  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    email: "",
    fechaNacimiento: "",
    grado: "",
    seccion: "",
    promedio: "",
    estado: "Activo",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError({});
    setAlerta(null);
    try {
      const resultado = await crear(form);
      if (resultado.ok) {
        setAlerta({ tipo: "exito", mensaje: "Estudiante creado correctamente." });
        setTimeout(() => navigate(RUTAS.ESTUDIANTES), 1500);
      } else {
        const err = resultado.error;
        if (err.fieldErrors) setFormError(err.fieldErrors);
        if (err.message) setFormError({ _: err.message });
        setAlerta({ tipo: "error", mensaje: err.message || "Corrija los errores del formulario." });
      }
    } catch (e) {
      setAlerta({ tipo: "error", mensaje: e.message || "Error inesperado." });
    } finally {
      // crear ya maneja el estado interno; no hay cargando global aquí
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">Nuevo Estudiante</h2>
        <p className="text-text-secondary">Complete los datos del estudiante.</p>
      </div>

      {cargando ? (
        <EstadoPantalla tipo="cargando" items={6} />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Formulario de registro</CardTitle>
          </CardHeader>
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            {alerta && <Alert tipo={alerta.tipo} mensaje={alerta.mensaje} dismissible onDismiss={() => setAlerta(null)} />}
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="nombre"
                label="Nombre"
                value={form.nombre}
                onChange={(v) => setForm({ ...form, nombre: v })}
                error={formError.nombre}
                required
              />
              <Input
                id="apellido"
                label="Apellido"
                value={form.apellido}
                onChange={(v) => setForm({ ...form, apellido: v })}
                error={formError.apellido}
                required
              />
            </div>
            <Input
              id="email"
              label="Correo electrónico"
              type="email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
              error={formError.email}
              required
              helper="Ejemplo: nombre@alumno.edu"
            />
            <div className="grid gap-4 sm:grid-cols-3">
              <Input
                id="fechaNacimiento"
                label="Fecha de nacimiento"
                type="date"
                value={form.fechaNacimiento}
                onChange={(v) => setForm({ ...form, fechaNacimiento: v })}
                error={formError.fechaNacimiento}
                required
              />
              <Input
                id="grado"
                label="Grado"
                value={form.grado}
                onChange={(v) => setForm({ ...form, grado: v })}
                error={formError.grado}
                required
                helper="Ej: 3ro, 4to, 5to"
              />
              <Input
                id="seccion"
                label="Sección"
                value={form.seccion}
                onChange={(v) => setForm({ ...form, seccion: v })}
                error={formError.seccion}
                required
                helper="Ej: A, B, C"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="promedio"
                label="Promedio (0 - 20)"
                type="number"
                step="0.1"
                min="0"
                max="20"
                value={form.promedio}
                onChange={(v) => setForm({ ...form, promedio: v })}
                error={formError.promedio}
                required
              />
              <Input
                id="estado"
                label="Estado"
                value={form.estado}
                onChange={(v) => setForm({ ...form, estado: v })}
                required
              />
            </div>
            {formError._ && <Alert tipo="error" mensaje={formError._} dismissible />}
            <CardActions>
              <Button type="submit" variant="primario">
                Guardar estudiante
              </Button>
              <Button type="button" variant="fantasma" onClick={() => navigate(RUTAS.ESTUDIANTES)}>
                Cancelar
              </Button>
            </CardActions>
          </form>
        </Card>
      )}
    </div>
  );
}
