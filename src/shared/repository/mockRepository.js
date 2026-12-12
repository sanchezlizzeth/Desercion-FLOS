/**
 * Implementación simulada del repositorio (mock).
 * Cumple los contratos publicados. Los datos viven en memoria del navegador
 * y sobreviven al recargar la página (localStorage).
 * 
 * AJUSTE: solo se permite rol "tutor". Se eliminó el acceso de administrador.
 */

import {
  TUTOR_SEMILLA,
  ESTUDIANTES_SEMILLA,
  USUARIOS_PRUEBA,
} from "../mock/data";

const STORAGE_KEY_TUTOR = "sis_tutor";
const STORAGE_KEY_ESTUDIANTES = "sis_estudiantes";

const leerStorage = (clave, valorPorDefecto) => {
  try {
    const raw = localStorage.getItem(clave);
    return raw ? JSON.parse(raw) : valorPorDefecto;
  } catch {
    return valorPorDefecto;
  }
};

const guardarStorage = (clave, valor) => {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    // localStorage puede no estar disponible en entornos de prueba
  }
};

let tutores = leerStorage(STORAGE_KEY_TUTOR, [TUTOR_SEMILLA]);
let estudiantes = leerStorage(STORAGE_KEY_ESTUDIANTES, [...ESTUDIANTES_SEMILLA]);

const generarId = (prefijo) => `${prefijo}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

export const crearMockRepository = () => {
  const tutor = {
    async getById(id) {
      await new Promise((r) => setTimeout(r, 300)); // simula latencia
      return tutores.find((t) => t.id === id) || null;
    },
    async list() {
      await new Promise((r) => setTimeout(r, 300));
      return [...tutores];
    },
    async create(data) {
      await new Promise((r) => setTimeout(r, 400));
      const nuevo = { ...data, id: generarId("tutor") };
      tutores = [...tutores, nuevo];
      guardarStorage(STORAGE_KEY_TUTOR, tutores);
      return nuevo;
    },
    async update(id, data) {
      await new Promise((r) => setTimeout(r, 400));
      const idx = tutores.findIndex((t) => t.id === id);
      if (idx === -1) return null;
      const actualizado = { ...tutores[idx], ...data };
      tutores[idx] = actualizado;
      guardarStorage(STORAGE_KEY_TUTOR, tutores);
      return actualizado;
    },
    async remove(id) {
      await new Promise((r) => setTimeout(r, 400));
      tutores = tutores.filter((t) => t.id !== id);
      guardarStorage(STORAGE_KEY_TUTOR, tutores);
      return { id };
    },
  };

  const estudiante = {
    async getById(id) {
      await new Promise((r) => setTimeout(r, 300));
      return estudiantes.find((e) => e.id === id) || null;
    },
    async list(filtros = {}) {
      await new Promise((r) => setTimeout(r, 350));
      let resultado = [...estudiantes];
      if (filtros.busqueda) {
        const q = String(filtros.busqueda).toLowerCase();
        resultado = resultado.filter(
          (e) =>
            `${e.nombre} ${e.apellido}`.toLowerCase().includes(q) ||
            e.email.toLowerCase().includes(q) ||
            e.grado.toLowerCase().includes(q)
        );
      }
      if (filtros.grado) {
        resultado = resultado.filter((e) => e.grado === filtros.grado);
      }
      if (filtros.seccion) {
        resultado = resultado.filter((e) => e.seccion === filtros.seccion);
      }
      if (filtros.estado) {
        resultado = resultado.filter((e) => e.estado === filtros.estado);
      }
      return resultado;
    },
    async create(data) {
      await new Promise((r) => setTimeout(r, 400));
      const nuevo = { ...data, id: generarId("est") };
      estudiantes = [...estudiantes, nuevo];
      guardarStorage(STORAGE_KEY_ESTUDIANTES, estudiantes);
      return nuevo;
    },
    async update(id, data) {
      await new Promise((r) => setTimeout(r, 400));
      const idx = estudiantes.findIndex((e) => e.id === id);
      if (idx === -1) return null;
      const actualizado = { ...estudiantes[idx], ...data };
      estudiantes[idx] = actualizado;
      guardarStorage(STORAGE_KEY_ESTUDIANTES, estudiantes);
      return actualizado;
    },
    async remove(id) {
      await new Promise((r) => setTimeout(r, 400));
      estudiantes = estudiantes.filter((e) => e.id !== id);
      guardarStorage(STORAGE_KEY_ESTUDIANTES, estudiantes);
      return { id };
    },
  };

  const sesion = {
    async login(email, password) {
      await new Promise((r) => setTimeout(r, 500));
      const usuario = USUARIOS_PRUEBA.find((u) => u.email === email);
      // ✅ Solo se permite iniciar sesión como tutor
      if (!usuario || usuario.password !== password || usuario.rol !== "tutor") {
        throw new Error("Credenciales inválidas");
      }
      const { password: _, ...sesion } = usuario;
      return sesion;
    },
    async logout() {
      await new Promise((r) => setTimeout(r, 200));
      return { ok: true };
    },
    async me() {
      await new Promise((r) => setTimeout(r, 200));
      const raw = localStorage.getItem("sis_sesion");
      return raw ? JSON.parse(raw) : null;
    },
  };

  return {
    tutor,
    estudiante,
    sesion,
  };
};