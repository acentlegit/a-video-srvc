import { Response } from 'express';

/**
 * Standard API response format for integrators.
 * Similar to LiveKit and other platform APIs - consistent, predictable.
 */
export function success<T>(res: Response, data: T, status = 200): Response {
  return res.status(status).json({
    success: true,
    data,
    meta: {
      timestamp: new Date().toISOString(),
    },
  } as ApiSuccess<T>);
}

export function error(
  res: Response,
  code: string,
  message: string,
  status = 400,
  details?: Record<string, unknown>
): Response {
  return res.status(status).json({
    success: false,
    error: {
      code,
      message,
      ...(details && { details }),
    },
    meta: {
      timestamp: new Date().toISOString(),
    },
  });
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
  meta: { timestamp: string };
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
  meta: { timestamp: string };
}
