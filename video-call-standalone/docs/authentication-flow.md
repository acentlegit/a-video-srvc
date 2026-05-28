# Authentication Flow

1. User submits credentials to `POST /api/auth/login`.
2. Auth service validates credentials and issues JWT:
   - `sub` (user id)
   - `email`
   - `role`
3. Frontend stores access token (recommended: memory + refresh strategy).
4. Widget/API clients send `Authorization: Bearer <token>`.
5. Domain services verify token using shared `JwtApiGuard`.
6. RBAC checks are performed in auth-service via `Roles` decorator and guard.

## Supported roles

- `SUPER_ADMIN`
- `FLEET_MANAGER`
- `DRIVER`
- `MAINTENANCE_STAFF`
