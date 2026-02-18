import { Request, Response, NextFunction } from 'express';

/**
 * API Key middleware for integrator authentication.
 * When REQUIRE_API_KEY=true, validates X-API-Key or Authorization: Bearer <key>
 */
const REQUIRE_API_KEY = process.env.REQUIRE_API_KEY === 'true';
const VALID_API_KEYS = new Set(
  (process.env.API_KEYS || '').split(',').map((k) => k.trim()).filter(Boolean)
);

function getHeader(req: Request, name: string): string | null {
  const val = req.headers[name];
  return Array.isArray(val) ? val[0] : val || null;
}

export function apiKeyAuth(req: Request, res: Response, next: NextFunction): void {
  if (!REQUIRE_API_KEY) {
    return next();
  }

  const raw = getHeader(req, 'x-api-key') || getHeader(req, 'authorization');
  const apiKey = raw?.startsWith('Bearer ') ? raw.slice(7) : raw;

  if (!apiKey) {
    res.status(401).json({
      success: false,
      error: {
        code: 'MISSING_API_KEY',
        message: 'API key required. Provide X-API-Key header or Authorization: Bearer <key>',
      },
    });
    return;
  }

  if (!VALID_API_KEYS.has(apiKey)) {
    res.status(403).json({
      success: false,
      error: {
        code: 'INVALID_API_KEY',
        message: 'Invalid or expired API key',
      },
    });
    return;
  }

  (req as Request & { apiKey?: string }).apiKey = apiKey;
  next();
}
