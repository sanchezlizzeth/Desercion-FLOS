/**
 * App principal - versión corregida con AuthProvider
 */
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TutorProfile from "./pages/TutorProfile";
import EstudiantesList from "./pages/EstudiantesList";
import EstudianteCreate from "./pages/EstudianteCreate";
import EstudianteEdit from "./pages/EstudianteEdit";
import EstudianteDetail from "./pages/EstudianteDetail";
import AccessDenied from "./pages/AccessDenied";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tutor" element={<TutorProfile />} />
          <Route path="/estudiantes" element={<EstudiantesList />} />
          <Route path="/estudiantes/crear" element={<EstudianteCreate />} />
          <Route path="/estudiantes/editar/:id" element={<EstudianteEdit />} />
          <Route path="/estudiantes/:id" element={<EstudianteDetail />} />
          <Route path="/acceso-denegado" element={<AccessDenied />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
