# 🚀 codebase-nest

> This template will help you get started with Nest

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node Version](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-%3E%3D10-orange.svg)](https://pnpm.io/)
[![Nest](https://img.shields.io/badge/NestJS-Latest-red.svg)](https://nestjs.com/)

---

## 📋 Overview

| Property        | Value                                             |
| --------------- | ------------------------------------------------- |
| **Name**        | codebase-nest                                     |
| **Description** | This template will help you get started with Nest |
| **Version**     | 0.1.0                                             |
| **License**     | MIT                                               |
| **Main**        | src/main.ts                                       |

## ⚙️ Requirements

| Requirement | Version           |
| ----------- | ----------------- |
| **Node**    | `>= 22`           |
| **pnpm**    | `>= 10`           |
| **npm**     | `please-use-pnpm` |
| **yarn**    | `please-use-pnpm` |
| **bun**     | `please-use-pnpm` |

## 🛠️ Scripts

This project includes several scripts to assist with development:

### Development Commands

```bash
pnpm dev            # Start development server
pnpm start          # Start production server
```

### Build & Quality

```bash
pnpm build          # Build project
pnpm format         # Format code
pnpm lint           # Lint code
pnpm type-check     # Type check
pnpm check-all      # Run all checks
```

### Database Migrations

```bash
pnpm database-backup                                            # Create database backup (IMPORTANT: Always backup before migrations!)
pnpm typeorm migration:create src/migrations/<file-name>        # Create new migration
pnpm typeorm migration:generate src/migrations/<file-name>      # Generate migration from entity changes
pnpm typeorm migration:run                                      # Run all pending migrations
pnpm typeorm migration:revert                                   # Revert last migration
pnpm typeorm migration:show                                     # Show migration status
```

## 🚀 Getting Started

To get started with this template, clone the repository and install dependencies:

```bash
# Start required services (PostgreSQL, Redis, etc.)
docker compose up -d

# Install dependencies
pnpm install
pnpm prepare

# Start development server
pnpm start:dev
```

---

<div align="center">

Made with ❤️ using [Nest](https://nestjs.com/)

</div>
