# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Essential Commands

### Development

```bash
# Start development server with watch mode
pnpm dev

# Build the project
pnpm build

# Start production server
pnpm start

# Run all quality checks (format, lint, type-check in parallel)
pnpm check-all
```

### Code Quality

```bash
# Format code with Prettier
pnpm format

# Lint and auto-fix with ESLint
pnpm lint

# Type check without emitting files
pnpm type-check
```

### Database & Migrations

```bash
# CRITICAL: Always backup database before running migrations
pnpm database-backup

# Create a new empty migration file
pnpm typeorm migration:create src/migrations/<migration-name>

# Generate migration from entity changes
pnpm typeorm migration:generate src/migrations/<migration-name>

# Run all pending migrations
pnpm typeorm migration:run

# Revert the last migration
pnpm typeorm migration:revert

# Show migration status
pnpm typeorm migration:show
```

**Important Notes**:

- Migration files must be placed in `src/migrations/` (not `migrations/`)
- Backups are stored in `backups/` directory with timestamp
- Database backup requires `pg_dump` to be installed locally

### Infrastructure

```bash
# Start PostgreSQL database (required for development)
docker compose up -d

# Stop all services
docker compose down
```

**Database Details**:

- PostgreSQL 16 Alpine image
- Data persisted in `./volumes/postgres/`
- Binds to 127.0.0.1 only for security

## Architecture Overview

### Module Organization Pattern

- **Versioned API Structure**: All modules use versioned controllers/services (`v1/`, `v2/`, etc.) to support API versioning without breaking changes
- **Module Directory Structure**:
  ```
  modules/<module-name>/
  ├── v1/                    # Version 1 API
  │   ├── <module>.controller.ts
  │   ├── <module>.service.ts
  │   └── dtos/
  ├── entities/              # TypeORM entities
  ├── repositories/          # Custom repository patterns
  ├── strategies/            # Passport strategies (auth only)
  └── <module>.module.ts     # Module definition
  ```

### Core Infrastructure (Global)

- **Interceptors** (`src/interceptors/`):
  - `TransformInterceptor`: Standardizes all API responses with automatic camelCase→snake_case conversion
  - `TimeoutInterceptor`: Handles request timeouts
- **Filters** (`src/filters/`):
  - `HttpExceptionFilter`: Global exception handling
- **Guards** (`src/guards/`):
  - `JwtAuthGuard`: JWT authentication
  - `LocalAuthGuard`: Local authentication
- **Logging**: Pino logger configured globally via `LoggerModule` (see `src/configs/logger.config.ts`)
  - Console output: Pretty-printed with colorization in development
  - File output: `logs/combined.log` (info+) and `logs/error.log` (errors only)
  - Log level: debug in development, info in production

### Path Aliases

```typescript
@/*   → src/*
@@/*  → ./* (project root)
```

### Authentication Architecture

- **Strategy**: JWT with Passport.js
- **Flow**:
  1. Login via `LocalStrategy` → validates credentials against bcrypt hashed passwords
  2. Returns JWT access token + refresh token
  3. Protected routes use `JwtStrategy` for validation
- **Guards**: `@UseGuards(JwtAuthGuard)` for protected endpoints
- **Password Security**: Passwords are hashed with bcryptjs (cost factor: 10) and excluded from default queries via `@Exclude()` decorator

### Database Architecture

- **ORM**: TypeORM with PostgreSQL
- **Entity Registration**: All entities must be registered in `src/configs/database.config.ts` entities array
- **Migrations**:
  - Migration files: `src/migrations/*.ts`
  - Migration config: uses `@@/migrations/*.ts` pattern in database config
  - **Auto-sync**: `synchronize: false` - migrations are mandatory for schema changes
- **Repository Pattern**: Custom repositories wrap TypeORM repositories for business logic isolation
  - Example: `UserRepository` provides `findUserByWithPassword()` to explicitly select password field (since password has `select: false` by default)

### API Conventions

- **Base Path**: All routes prefixed with `/api`
- **Versioning**: URI-based versioning (`/api/v1/...`)
- **Swagger**: Available at `/api-docs` in development
- **Response Format**: All responses transformed by `TransformInterceptor`:
  - Request bodies: snake_case → camelCase
  - Response data: camelCase → snake_case
  - Standard format: `{ status: "success", data: {...}, meta: {...} }`
- **Rate Limiting**: 10 requests per 60 seconds via `ThrottlerGuard`

## Code Quality Standards

### ESLint Configuration

- **Key Rules**:
  - `@typescript-eslint/no-explicit-any`: error (no `any` types allowed)
  - Unused variables must be prefixed with `_`
  - Console allowed only for `console.error` and `console.info`
  - `eslint-plugin-perfectionist` enforces natural sorting order

### TypeScript Configuration

- **Target**: ES2022
- **Strict Checks**: Disabled (`strictNullChecks: false`, `noImplicitAny: false`)
- **Decorators**: Experimental decorators enabled for NestJS

## Environment & Configuration

### Required Environment Variables

See `.env.sample` for complete list. Key variables:

- `PORT`: Application port (default: 8080)
- `NODE_ENV`: Environment (develop/production)
- `JWT_SECRET_KEY`: JWT signing secret (required, throws error if missing)
- `JWT_EXPIRE`: Access token expiration (default: 1d)
- `JWT_REFRESH_EXPIRE`: Refresh token expiration (default: 10d)
- `ORIGIN_BASE_URL`: CORS origin (default: http://localhost:3000)
- `POSTGRES_*`: Database connection details (host, port, username, password, name)

### Configuration Files

All configs in `src/configs/`:

- `database.config.ts`: TypeORM configuration
- `jwt.config.ts`: JWT strategy settings
- `logger.config.ts`: Pino logger setup
- `swagger.config.ts`: OpenAPI documentation
- `cors.config.ts`: CORS policy (defaults to localhost:3000)

## Git Workflow

### Branch Naming

Enforced pattern: `^(feature|bugfix|hotfix|release)/.+|(master)$`

Examples:

- ✅ `feature/user-authentication`
- ✅ `bugfix/login-validation`
- ✅ `hotfix/security-patch`
- ❌ `my-feature` (will be rejected)

### Pre-commit Hooks

- Automatic formatting and linting via `lint-staged`
- Branch name validation
- Managed by Husky

## Package Manager

**CRITICAL**: This project uses **pnpm only**. npm, yarn, and bun are explicitly blocked via:

- `engines` in package.json
- `preinstall` script enforcement
- Node.js >=22 and pnpm >=10 required

## Shared Resources

### `src/shared/` Organization

- `apis/`: External API integrations
- `utils/`: Utility functions (e.g., `convertToCamelCase`, `convertToSnakeCase`)
- `definitions/`: Type definitions organized by category
  - `types/`: TypeScript type definitions (e.g., `TSuccessResponse`, `TErrorResponse`)
  - `constants/`: Application constants (e.g., `ERROR_CODES`, `SWAGGER_API`, `NODE_ENVS`)
  - `enums/`: Enumeration types (e.g., `EUserRole`, `EResponseStatus`)
  - `interfaces/`: Interface definitions
  - `declarations/`: Module declarations

### Exception Handling

- **Base Exception**: `BaseHttpException` extends `HttpException` with standardized error response format
- **Error Format**: `{ code: string, message: string, data: any }`
- **Usage**: Throw `BaseHttpException` with `ERROR_CODES` constant and appropriate `HttpStatus`
- Example: User validation failures return 409 Conflict with field names in data property
