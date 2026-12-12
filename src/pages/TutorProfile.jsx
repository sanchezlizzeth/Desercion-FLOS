/**
 * Página de perfil del tutor (solo lectura con opción de editar).
 */
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { RUTAS } from "../navigation/routes";
import {
  Card,
  CardHeader,
  CardTitle,
  Button,
  Input,
  Badge,
  Avatar,
  EstadoPantalla,
  Alert,
} from "../design";
import { useTutorCases } from "../hooks/useTutor";

export default function TutorProfile() {
  const { datos, cargando, error, actualizar, reset } = useTutorCases();
  const navigate = useNavigate();

  // Todos los hooks SIEMPRE se ejecutan (nunca dentro de condiciones ni antes de un return)
  const [editando, setEditando] = useState(false);
  const [formError, setFormError] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    fechaIngreso: "",
  });

  // Sincronizar el formulario con los datos cuando carguen o se cancele edición
  useEffect(() => {
    if (!datos) return; // <- guarda el efecto si aún no hay datos
    setForm({
      nombre: datos.nombre,
      email: datos.email,
      telefono: datos.telefono,
      fechaIngreso: datos.fechaIngreso,
    });
    setFormError({});
  }, [datos, editando]);

  // Returns anticipados DESPUÉS de todos los hooks
  if (cargando) return <EstadoPantalla tipo="cargando" items={4} />;
  if (error) return <EstadoPantalla tipo="error" titulo="No se pudo cargar el perfil" onReintentar={reset} />;
  if (!datos) return <EstadoPantalla tipo="vacio" titulo="No hay perfil de tutor" />;

  const handleGuardar = async (e) => {
    e.preventDefault();
    setFormError({});
    setGuardando(true);
    try {
      await actualizar({
        nombre: form.nombre,
        email: form.email,
        telefono: form.telefono,
        fechaIngreso: form.fechaIngreso,
      });
      setEditando(false);
    } catch (e) {
      setFormError(e.fieldErrors || {});
      if (e.message) setFormError({ _: e.message });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">Mi Perfil de Tutor</h2>
        <p className="text-text-secondary">Gestione sus datos personales.</p>
      </div>

      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <CardTitle>{datos.nombre}</CardTitle>
            <p className="text-text-muted text-sm">{datos.email}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secundario" onClick={() => setEditando(true)} disabled={editando || guardando}>
              Editar datos
            </Button>
          </div>
        </CardHeader>

        {editando ? (
          <form onSubmit={handleGuardar} className="p-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="nombre"
                label="Nombre completo"
                value={form.nombre}
                onChange={(v) => setForm({ ...form, nombre: v })}
                error={formError.nombre}
                required
              />
              <Input
                id="email"
                label="Correo electrónico"
                type="email"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                error={formError.email}
                required
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="telefono"
                label="Teléfono"
                value={form.telefono}
                onChange={(v) => setForm({ ...form, telefono: v })}
                error={formError.telefono}
                required
              />
              <Input
                id="fechaIngreso"
                label="Fecha de ingreso"
                type="date"
                value={form.fechaIngreso}
                onChange={(v) => setForm({ ...form, fechaIngreso: v })}
                error={formError.fechaIngreso}
                required
              />
            </div>
            {formError._ && <Alert tipo="error" mensaje={formError._} dismissible />}
            <div className="flex gap-2">
              <Button type="submit" variant="primario" loading={guardando}>
                Guardar cambios
              </Button>
              <Button type="button" variant="fantasma" onClick={() => setEditando(false)}>
                Cancelar
              </Button>
            </div>
          </form>
        ) : (
          <div className="p-5 grid gap-4 sm:grid-cols-2">
            <div className="bg-primary-50 rounded-lg p-4 border border-primary/100">
              <p className="text-xs text-text-muted uppercase tracking-wider">Teléfono</p>
              <p className="text-text-primary font-medium">{datos.telefono}</p>
            </div>
            <div className="bg-primary-50 rounded-lg p-4 border border-primary/100">
              <p className="text-xs text-text-muted uppercase tracking-wider">Fecha de ingreso</p>
              <p className="text-text-primary font-medium">{datos.fechaIngreso}</p>
            </div>
            <div className="bg-primary-50 rounded-lg p-4 border border-primary/100">
              <p className="text-xs text-text-muted uppercase tracking-wider">Rol</p>
              <Badge variant="neutro">{datos.rol}</Badge>
            </div>
            <div className="bg-primary-50 rounded-lg p-4 border border-primary/100">
              <p className="text-xs text-text-muted uppercase tracking-wider">Correo</p>
              <p className="text-text-primary font-medium break-all">{datos.email}</p>
            </div>
          </div>
        )}
      </Card>

      <div className="text-center">
        <Button variant="fantasma" asChild={false} onClick={() => navigate(RUTAS.DASHBOARD)}>
          <span className="material-symbols text-sm mr-2">arrow_back</span> Volver al panel
        </Button>
      </div>
    </div>
  );
}