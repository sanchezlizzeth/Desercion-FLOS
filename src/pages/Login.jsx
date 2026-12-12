/**
 * Página de inicio de sesión (pública) - versión simple y directa.
 */
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);
    const resultado = await login(form.email, form.password);
    setCargando(false);
    if (resultado.ok) {
      navigate(from, { replace: true });
    } else {
      setError(resultado.error || "Credenciales inválidas. Intente con las cuentas de demostración.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f8fafc", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div style={{ width: "100%", maxWidth: "400px", padding: "24px" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#1d4ed8", fontWeight: "bold", fontSize: "20px", marginBottom: "12px" }}>
            <span style={{ fontSize: "24px" }}>🎓</span>
            <span>Sistema</span>
          </div>
          <h1 style={{ margin: "0 0 8px 0", color: "#0f172a", fontSize: "24px" }}>Iniciar sesión</h1>
          <p style={{ margin: 0, color: "#64748b", fontSize: "14px" }}>Sistema de Gestión Académica</p>
        </div>

        {error && (
          <div style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626", padding: "12px", borderRadius: "8px", marginBottom: "20px", fontSize: "14px" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "14px", fontWeight: "600", color: "#0f172a" }}>Correo electrónico</label>
            <input
              id="email"
              type="email"
              placeholder="tutor@colegio.edu"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              style={{ padding: "10px 12px", border: "1px solid #e2e8f0", borderRadius: "8px", fontSize: "14px", fontFamily: "inherit", outline: "none" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "14px", fontWeight: "600", color: "#0f172a" }}>Contraseña</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              style={{ padding: "10px 12px", border: "1px solid #e2e8f0", borderRadius: "8px", fontSize: "14px", fontFamily: "inherit", outline: "none" }}
            />
          </div>

          <button
            type="submit"
            disabled={cargando}
            style={{ background: "#1d4ed8", color: "white", border: "none", padding: "12px", borderRadius: "8px", fontSize: "16px", fontWeight: "600", cursor: cargando ? "not-allowed" : "pointer", fontFamily: "inherit", opacity: cargando ? 0.7 : 1 }}
          >
            {cargando ? "Ingresando..." : "Iniciar sesión"}
          </button>
        </form>

        <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid #e2e8f0", textAlign: "center" }}>
          <p style={{ margin: "0 0 12px 0", color: "#64748b", fontSize: "13px" }}>Cuenta</p>
          <div style={{ textAlign: "left", fontSize: "12px", color: "#94a3b8", lineHeight: "1.6" }}>
            <div style={{ marginBottom: "4px" }}>Tutor: <strong>tutor@colegio.edu</strong> / demo1234</div>
          </div>
        </div>
      </div>
    </div>
  );
}
