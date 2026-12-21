# Nuxt Auto CRUD Template

## Introduction

**The Nuxt Auto CRUD Template is the production-ready Nuxt 4 + Nuxt UI 4 implementation of nuxt-auto-crud.** It serves as the blueprint for creating specialized apps with zero-rebuild core logic.


### 🚀 Getting Started

Application data (including CRUD, authentication, and permissions) uses MySQL exclusively. Nuxt Content keeps its own local content index using its required SQLite adapter; it is separate from application data. Start MySQL with Docker Compose, then set `DATABASE_URL` in `.env` using the example in `.env.example`.

```bash
docker compose up -d
bun db:generate
bun dev
```

---

| Component | Technology Stack |
| :--- | :--- |
| **UI Framework** | Nuxt UI 4 (Tailwind 4) |
| **Core Engine** | `nuxt-auto-crud` |
| **Database** | MySQL 8.4 + Drizzle ORM |
| **Auth** | `nuxt-auth-utils` (Session-based) |
| **Authorization** | custom built |

## Features
* **Dynamic CRUD**: Fully dynamic logic without code generation.
* **Dynamic Forms & Tables**: Built-in search, pagination, and validation.
* **Relation Handling**: Seamlessly manage database relationships.
* **Admin Dashboard**: Centralized management interface.
* **Auth Ready**: Integrated Social Login and Password Reset.
* **Real-time Sync**: Zero-config SSE broadcasting for instant UI updates. 
> **Note:** Real-time Sync is currently not supported for serverless environments.

## Seeding
* Seeding is triggered upon the first login of `NUXT_ADMIN_EMAIL` (defaults to `admin@example.com`).

## Demo Credentials
Default users initialized during the first-run seed (Password: `$1Password`):

| Role | Email | Permissions |
| :--- | :--- | :--- |
| **Admin** | `admin@example.com` | Full System Access |
| **Manager** | `manager@example.com` | Global CRUD |
| **Customer** | `customer@example.com` | Resource Ownership Only |

## 🛠 Development Workflow
1.  **Define Schema**: Add your Drizzle table in `server/db/schema/`.
2.  **Generate & migrate**: Run `bun db:generate` after schema changes; apply pending migrations with `bun db:migrate`.
3.  **Roles**: (Optional) Configure `rolesToSeed` in `app.config.ts`.
4.  **Permissions**: (Optional) Configure necessary permissions for the resources (tables) in **Admin Dashboard -> Resource Permissions**.
5.  **Guest View**: (Optional) Define public columns in `nuxt.config.ts` under `autoCrud.resources`.

## 🤖 Agentic Ready
This project is optimized for Agentic Workflows using the **Model Context Protocol (MCP)**. It provides structured intelligence to AI agents, allowing them to build, explore, and interact with the application seamlessly.

### Core MCP Servers (Standard)
1.  **`nac-schema-inspector` (Discovery)**: Performs introspection on the runtime engine. Use it to fetch the `/api/_meta` manifest and understand the dynamic schema without reading source files.
2.  **`nuxt` (Framework Intelligence)**: Provides deep context on Nuxt 4 patterns, auto-imports, and directory structures. Essential for framework-native refactoring.
3.  **`nuxt-ui` (Design Logic)**: Real-time documentation for Nuxt UI 4 components. Used by agents to generate premium, `U-` prefixed interfaces consistent with this template.

### Protocol for Agents:
1. **Introspection**: Use `nac-schema-inspector` on `/api/_meta?format=md` to map available pluralized endpoints and data structures.
2. **Standard Implementation**: Leverage `nuxt` and `nuxt-ui` servers to ensure code matches the Nuxt 4 + Tailwind 4 architectural standards.


## Quick Install
```bash
npx nuxi init -t gh:clifordpereira/nuxt-auto-crud_template <project-name>
bun db:generate
bun dev
```

The app requires `DATABASE_URL` to connect to MySQL. For the included Docker service, use `mysql://nuxt_user:nuxt_password@127.0.0.1:3306/nuxt_db`.

For installing `nuxt-auto-crud` into an existing app, please see [Manual Installation](https://auto-crud.clifland.in/docs/manual-installation).

---
## 🔗 Project Links
- [Documentation](https://auto-crud.clifland.in/docs/auto-crud)
- [YouTube Walkthrough](https://www.youtube.com/watch?v=_o0cddJUU50&list=PLnbvxcojhIixqM1J08Tnm7vmMdx2wsy4B)
- [Core Engine Repo](https://github.com/clifordpereira/nuxt-auto-crud)
- [Creator](https://www.clifland.in/)