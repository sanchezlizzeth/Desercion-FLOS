/**
 * Hook del estudiante (CRUD completo). Expone datos y acciones a la pantalla.
 * La pantalla no toca el repositorio directamente.
 */
import { useState, useCallback } from "react";
import { crearCasosDeUsoEstudiante } from "../domains/estudiante/Estudiante.useCases";
import { crearMockRepository } from "../shared/repository/mockRepository";

const repository = crearMockRepository();
const casos = crearCasosDeUsoEstudiante(repository);

export function useEstudiante() {
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const listar = useCallback(async (filtros = {}) => {
    setCargando(true);
    setError(null);
    try {
      const lista = await casos.listarEstudiantes(filtros);
      setDatos(lista);
      return lista;
    } catch (e) {
      setError(e);
      return [];
    } finally {
      setCargando(false);
    }
  }, [casos]);

  const obtener = useCallback(async (id) => {
    setCargando(true);
    setError(null);
    try {
      return await casos.obtenerEstudiante(id);
    } catch (e) {
      setError(e);
      return null;
    } finally {
      setCargando(false);
    }
  }, [casos]);

  const crear = useCallback(async (data) => {
    try {
      const nuevo = await casos.registrarEstudiante(data);
      setDatos((prev) => [...prev, nuevo]);
      return { ok: true, datos: nuevo };
    } catch (e) {
      return { ok: false, error: e };
    }
  }, [casos]);

  const editar = useCallback(async (id, data) => {
    try {
      const actualizado = await casos.actualizarEstudiante(id, data);
      setDatos((prev) => prev.map((e) => (e.id === id ? actualizado : e)));
      return { ok: true, datos: actualizado };
    } catch (e) {
      return { ok: false, error: e };
    }
  }, [casos]);

  const eliminar = useCallback(async (id) => {
    try {
      await casos.eliminarEstudiante(id);
      setDatos((prev) => prev.filter((e) => e.id !== id));
      return { ok: true };
    } catch (e) {
      return { ok: false, error: e };
    }
  }, [casos]);

  return {
    datos,
    cargando,
    error,
    listar,
    obtener,
    crear,
    editar,
    eliminar,
    recargar: () => listar(),
  };
}
