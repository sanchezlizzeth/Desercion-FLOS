/**
 * Página de acceso denegado.
 */
import { Link, useNavigate } from "react-router-dom";
import { RUTAS } from "../navigation/routes";
import { Button, Card, CardHeader, CardTitle, Alert } from "../design";

export default function AccessDenied() {
  const navigate = useNavigate();
  return (
    <Card padding="amplio" className="max-w-md mx-auto mt-10">
      <CardHeader className="text-center">
        <CardTitle>Acceso denegado</CardTitle>
        <p className="text-text-muted text-sm">
          No tiene permisos para ver esta página.
        </p>
      </CardHeader>
      <Alert tipo="advertencia" mensaje="Contacte con el administrador si necesita acceso." dismissible />
      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <Button variant="primario" onClick={() => navigate(RUTAS.DASHBOARD)}>
          Volver al panel
        </Button>
        <Button variant="fantasma" onClick={() => navigate(RUTAS.LOGIN)}>
          Cambiar de usuario
        </Button>
      </div>
    </Card>
  );
}
