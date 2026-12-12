/**
 * Errores de negocio. Sirven para distinguir errores de validación
 * de errores inesperados, sin depender del framework.
 */
export class AppError extends Error {
  constructor(message, code = "APP_ERROR", status = 400) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.status = status;
  }
}

export class ValidationError extends AppError {
  constructor(message, fieldErrors = {}) {
    super(message, "VALIDATION_ERROR", 400);
    this.name = "ValidationError";
    this.fieldErrors = fieldErrors;
  }
}

export class NotFoundError extends AppError {
  constructor(resource = "Registro") {
    super(`${resource} no encontrado`, "NOT_FOUND", 404);
    this.name = "NotFoundError";
  }
}

export class DuplicateError extends AppError {
  constructor(resource = "Registro") {
    super(`El ${resource} ya existe`, "DUPLICATE", 409);
    this.name = "DuplicateError";
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "No autorizado") {
    super(message, "UNAUTHORIZED", 403);
    this.name = "UnauthorizedError";
  }
}
