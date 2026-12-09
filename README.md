# Nestjs_Course

A small REST API built with [NestJS](https://nestjs.com/) while following a NestJS course. It manages users in memory and demonstrates the core NestJS building blocks: controllers, services, DTOs with validation, middleware, guards, interceptors and a custom logger.

> Data is stored in memory only, so it resets every time the server restarts.

## Tech stack

- NestJS 12 (TypeScript)
- class-validator / class-transformer for DTO validation
- Express (via `@nestjs/platform-express`)
- Jest for testing

## Requirements

- Node.js 22.12 or higher
- npm

## Getting started

```bash
git clone https://github.com/Hardik8369/Nestjs_Course.git
cd Nestjs_Course/nestjs_course
npm install
npm run start:dev
```

The server runs at `http://localhost:3000`.

## Scripts

| Command | What it does |
|---|---|
| `npm run start:dev` | Start in watch mode (auto-restarts on changes) |
| `npm run start` | Start once |
| `npm run build` | Compile to `dist/` |
| `npm run start:prod` | Run the compiled build |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run end-to-end tests |
| `npm run lint` | Lint the code |

## Authentication

Every request must include an API key header (checked by `ApiKeyMiddleware`):

```
x-api-key-123: secret-key-123
```

This is a demo key for learning. Never hard-code real secrets in a real project.

Deleting a user also needs an admin role header (checked by `RoleGuard`):

```
role: admin
```

## API endpoints

Base path: `/user`

| Method | Route | Description | Extra requirements |
|---|---|---|---|
| GET | `/user` | List users. Optional filter: `?name=jane` | API key |
| GET | `/user/:id` | Get one user. Returns 404 if not found | API key |
| POST | `/user` | Create a user (validated body) | API key |
| PUT | `/user/:id` | Update a user | API key |
| DELETE | `/user/:id` | Delete a user | API key + `role: admin` |

Successful responses are wrapped by a transform interceptor:

```json
{
  "statusCode": 200,
  "message": "Success",
  "data": { "id": 1, "name": "John Doe", "email": "john@example.com" }
}
```

### Example requests (PowerShell)

```powershell
# List users
Invoke-RestMethod -Uri http://localhost:3000/user -Headers @{ 'x-api-key-123' = 'secret-key-123' }

# Create a user
Invoke-RestMethod -Method Post -Uri http://localhost:3000/user `
  -Headers @{ 'x-api-key-123' = 'secret-key-123' } `
  -ContentType 'application/json' `
  -Body '{"name":"Alex","email":"alex@example.com"}'

# Delete a user (admin only)
Invoke-RestMethod -Method Delete -Uri http://localhost:3000/user/1 `
  -Headers @{ 'x-api-key-123' = 'secret-key-123'; role = 'admin' }
```

## Project structure

```
nestjs_course/
├── src/
│   ├── guards/         # RoleGuard (admin check)
│   ├── middleware/     # ApiKeyMiddleware
│   ├── user/           # controller, service, module, DTOs, logger
│   ├── utils/          # TransformInterceptor (response wrapper)
│   ├── app.module.ts
│   └── main.ts
└── test/               # e2e tests
```

## What this project covers

- Controllers and routing with `@Get`, `@Post`, `@Put`, `@Delete`
- Providers and dependency injection
- DTOs with `class-validator` and `ValidationPipe`
- Route params with `ParseIntPipe`
- Built-in exceptions such as `NotFoundException`
- Middleware, guards and interceptors
- A custom injectable logger service

## Author

Hardik K M ([@Hardik8369](https://github.com/Hardik8369))