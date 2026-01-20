# BrewHaus

## The Tech Stack

### Component Choice Rationale

- Monorepo Manager Turborepo + pnpm Efficient build caching and orchestration for multi-app workspace
- Language TypeScript End-to-End type safety (Frontend ↔ Backend).
- Frontend Framework Vue 3 Reactive, component-based UI.
- UI Library shadcn-vue Accessible components with granular styling control.
- Custom CSS variables/Tailwind config.
- Backend Framework NestJS (Express) "Standard" architecture for maximum ecosystem compatibility.
- Hybrid Bridge Capacitor.js Wraps the web app into native binaries for Mobile & Desktop - **Incomplete**
- Database SQLite Zero-config, file-based database for rapid dev - **Incomplete**
- ORM Prisma Best-in-class TypeScript generation and migration workflow - **Incomplete**

### Steps to run

1. Clone the repository
2. The project uses pnpm for management. In the root directory of the project, run the following command

```
pnpm install
```

3. There is a package.json file for each part of the monorepo:

- apps/client:

```
pnpm --filter @brewhaus/client run dev
```

- apps/server:

```
pnpm --filter @brewhaus/server start:dev
```

- pacakge/database: commands to build/generate

```
pnpm --filter @brewhaus/database prisma generate (once required once to prior to "start:dev" server command)
```

- package/shared: commands to watch for changes to shared files (dtos)
