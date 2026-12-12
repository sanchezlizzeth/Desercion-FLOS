/**
 * Layout público: para login y páginas abiertas, sin menú lateral.
 */
import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary-50">
      <div className="w-full max-w-md p-6">
        <Outlet />
      </div>
    </div>
  );
}
