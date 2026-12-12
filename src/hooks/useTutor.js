/**
 * Hook del tutor. Expone datos y acciones del caso de uso a la pantalla.
 * La pantalla no toca el repositorio directamente.
 */
import { useState, useEffect, useCallback } from "react";
import { crearCasosDeUsoTutor } from "../domains/tutor/Tutor.useCases";
import { crearMockRepository } from "../shared/repository/mockRepository";

const repository = crearMockRepository();
const casos = crearCasosDeUsoTutor(repository);

export function useTutor() {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const tutor = await casos.obtenerTutor("tutor-1");
      setDatos(tutor);
    } catch (e) {
      setError(e);
    } finally {
      setCargando(false);
    }
  }, [casos]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const actualizar = useCallback(async (data) => {
    try {
      const actualizado = await casos.actualizarTutor("tutor-1", data);
      setDatos(actualizado);
      return actualizado;
    } catch (e) {
      throw e;
    }
  }, [casos]);

  const reset = useCallback(() => {
    setCargando(true);
    setError(null);
    cargar();
  }, [cargar]);

  return { datos, cargando, error, actualizar, reset };
}

export function useTutorCases() {
  return useTutor();
}

export function useTutorRepository() {
  return repository.tutor;
}
