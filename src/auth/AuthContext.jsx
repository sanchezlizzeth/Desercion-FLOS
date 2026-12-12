/**
 * Contexto de sesión simulada.
 * Solo frontend: guarda los datos mínimos de la sesión en localStorage.
 * Nunca guarda contraseñas.
 */
import { createContext, useContext, useReducer, useEffect } from "react";
import { crearMockRepository } from "../shared/repository/mockRepository";

const repository = crearMockRepository();

const initialState = {
  usuario: null,
  cargando: true,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "INICIO":
      return { ...state, cargando: true, error: null };
    case "EXITO":
      return { ...state, usuario: action.payload, cargando: false, error: null };
    case "ERROR":
      return { ...state, error: action.payload, cargando: false };
    case "CERRAR":
      return { ...initialState, cargando: false };
    default:
      return state;
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const init = async () => {
      dispatch({ type: "INICIO" });
      try {
        const sesionGuardada = localStorage.getItem("sis_sesion");
        if (sesionGuardada) {
          const usuario = JSON.parse(sesionGuardada);
          dispatch({ type: "EXITO", payload: usuario });
        } else {
          dispatch({ type: "CERRAR" });
        }
      } catch (e) {
        dispatch({ type: "ERROR", payload: e.message });
      }
    };
    init();
  }, []);

  const login = async (email, password) => {
    dispatch({ type: "INICIO" });
    try {
      const usuario = await repository.sesion.login(email, password);
      localStorage.setItem("sis_sesion", JSON.stringify(usuario));
      dispatch({ type: "EXITO", payload: usuario });
      return { ok: true };
    } catch (e) {
      dispatch({ type: "ERROR", payload: e.message });
      return { ok: false, error: e.message };
    }
  };

  const logout = async () => {
    await repository.sesion.logout();
    localStorage.removeItem("sis_sesion");
    dispatch({ type: "CERRAR" });
  };

  const value = {
    ...state,
    login,
    logout,
    estaAutenticado: !!state.usuario,
    rol: state.usuario?.rol,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
