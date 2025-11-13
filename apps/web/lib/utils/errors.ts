/**
 * Error Handling Utilities
 *
 * Standardizovani error tipovi i helper funkcije za API error handling
 */

/**
 * API Error kodovi
 */
export enum ErrorCode {
  // Authentication & Authorization
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  INVALID_TOKEN = 'INVALID_TOKEN',

  // Resource Errors
  NOT_FOUND = 'NOT_FOUND',
  ALREADY_EXISTS = 'ALREADY_EXISTS',

  // Validation Errors
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  INVALID_INPUT = 'INVALID_INPUT',

  // Database Errors
  DATABASE_ERROR = 'DATABASE_ERROR',
  CONSTRAINT_VIOLATION = 'CONSTRAINT_VIOLATION',

  // Multi-tenancy
  ORGANIZATION_NOT_FOUND = 'ORGANIZATION_NOT_FOUND',
  INVALID_ORGANIZATION = 'INVALID_ORGANIZATION',

  // Generic
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  BAD_REQUEST = 'BAD_REQUEST',
}

/**
 * API Error klasa
 */
export class ApiError extends Error {
  constructor(
    public code: ErrorCode,
    public message: string,
    public statusCode: number = 500,
    public details?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }

  toJSON() {
    return {
      success: false,
      error: {
        code: this.code,
        message: this.message,
        details: this.details,
      },
    };
  }
}

/**
 * Helper funkcije za kreiranje error-a
 */
export const createError = {
  notFound: (resource: string, id?: string) =>
    new ApiError(
      ErrorCode.NOT_FOUND,
      `${resource}${id ? ` sa ID ${id}` : ''} nije pronađen`,
      404
    ),

  unauthorized: (message = 'Neautorizovani pristup') =>
    new ApiError(ErrorCode.UNAUTHORIZED, message, 401),

  forbidden: (message = 'Nemate dozvolu za ovu akciju') =>
    new ApiError(ErrorCode.FORBIDDEN, message, 403),

  validation: (message: string, details?: unknown) =>
    new ApiError(ErrorCode.VALIDATION_ERROR, message, 400, details),

  alreadyExists: (resource: string) =>
    new ApiError(
      ErrorCode.ALREADY_EXISTS,
      `${resource} već postoji`,
      409
    ),

  database: (message = 'Greška u bazi podataka', details?: unknown) =>
    new ApiError(ErrorCode.DATABASE_ERROR, message, 500, details),

  badRequest: (message: string) =>
    new ApiError(ErrorCode.BAD_REQUEST, message, 400),

  internal: (message = 'Interna greška servera', details?: unknown) =>
    new ApiError(ErrorCode.INTERNAL_ERROR, message, 500, details),

  organizationNotFound: (orgId: string) =>
    new ApiError(
      ErrorCode.ORGANIZATION_NOT_FOUND,
      `Organizacija sa ID ${orgId} nije pronađena`,
      404
    ),
};

/**
 * Response helper za success odgovore
 */
export function successResponse<T>(data: T, meta?: Record<string, unknown>) {
  return {
    success: true,
    data,
    ...(meta && { meta }),
  };
}

/**
 * Response helper za error odgovore
 */
export function errorResponse(error: ApiError | Error) {
  if (error instanceof ApiError) {
    return {
      response: new Response(JSON.stringify(error.toJSON()), {
        status: error.statusCode,
        headers: { 'Content-Type': 'application/json' },
      }),
      statusCode: error.statusCode,
    };
  }

  // Generički error
  return {
    response: new Response(
      JSON.stringify({
        success: false,
        error: {
          code: ErrorCode.INTERNAL_ERROR,
          message: error.message || 'Interna greška servera',
        },
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    ),
    statusCode: 500,
  };
}

/**
 * Prisma error handler - konvertuje Prisma errors u API errors
 */
export function handlePrismaError(error: unknown): ApiError {
  // Type guard za Prisma error
  if (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof error.code === 'string'
  ) {
    const prismaError = error as { code: string; meta?: Record<string, unknown> };

    switch (prismaError.code) {
      case 'P2002':
        return createError.alreadyExists('Resurs');
      case 'P2025':
        return createError.notFound('Resurs');
      case 'P2003':
        return new ApiError(
          ErrorCode.CONSTRAINT_VIOLATION,
          'Referentni integritet je narušen',
          400,
          prismaError.meta
        );
      default:
        return createError.database('Greška u bazi podataka', prismaError);
    }
  }

  return createError.internal('Neočekivana greška');
}
