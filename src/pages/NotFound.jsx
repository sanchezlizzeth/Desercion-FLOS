/**
 * Página 404 personalizada.
 */
import { Link, useNavigate } from "react-router-dom";
import { RUTAS } from "../navigation/routes";
import { Button, Card, CardHeader, CardTitle, Alert } from "../design";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <Card padding="amplio" className="max-w-md mx-auto mt-10">
      <CardHeader className="text-center">
        <div className="material-symbols text-6xl text-text-muted mb-3">error_outline</div>
        <CardTitle>Página no encontrada</CardTitle>
        <p className="text-text-muted text-sm">La página que busca no existe.</p>
      </CardHeader>
      <Alert tipo="informacion" mensaje="Verifique la dirección o regrese al panel." dismissible />
      <div className="mt-6">
        <Button variant="primario" onClick={() => navigate(RUTAS.DASHBOARD)}>
          Ir al panel
        </Button>
      </div>
    </Card>
  );
}
