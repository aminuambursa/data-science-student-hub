# Modular Architecture Design for Data Science Student Hub

## High-level system overview

This solution is a frontend-first modular application designed for UK data science students. It focuses on a clean separation of concerns by splitting the app into:

- Configuration module
- Data module
- Service module
- Feature modules
- UI/layout module
- Shared type definitions

A loading screen is included with a 5 second enforced experience before the main catalog view appears.

## Modular architecture breakdown

1. `config`
   - Purpose: store app-level constants and environment values.
   - Responsibility: provide values that are read-only and shared across modules.
   - Output: `AppConfig` object.

2. `types`
   - Purpose: define domain models and shared contracts.
   - Responsibility: ensure components and services agree on project schema.
   - Output: `ProjectSummary`, `DomainArea`, `DifficultyLevel`.

3. `modules/data`
   - Purpose: hold seeded data for the project catalog.
   - Responsibility: supply mock dataset for quick development.
   - Output: `projectCatalog` array.

4. `modules/services`
   - Purpose: abstract data access and retrieval.
   - Responsibility: expose interface methods such as `getAllProjects()`.
   - Output: `projectRepository` service.

5. `modules/project-catalog`
   - Purpose: feature module for listing student projects.
   - Responsibility: render project cards and accept project arrays as input.
   - Output: `ProjectCatalog` and `ProjectCard` components.

6. `modules/layout`
   - Purpose: page layout and shell rendering.
   - Responsibility: host app header and content structure.
   - Output: `AppLayout`.

7. `modules/loading`
   - Purpose: initial load screen experience.
   - Responsibility: present a progress bar and block until 5 seconds complete.
   - Output: `LoadingScreen`.

## File / folder structure

```
package.json
README.md
DESIGN.md
index.html
vite.config.ts
tsconfig.json
tsconfig.node.json
src/
  main.tsx
  App.tsx
  config/
    appConfig.ts
  types/
    index.ts
  modules/
    data/
      projectCatalog.ts
    services/
      projectService.ts
    layout/
      AppLayout.tsx
    loading/
      LoadingScreen.tsx
    project-catalog/
      ProjectCatalog.tsx
      ProjectCard.tsx
  styles/
    global.css
```

## Description of each module

- `App.tsx` — orchestrator that decides whether to show the loading screen or the catalog.
- `src/config/appConfig.ts` — centralized configuration and app metadata.
- `src/modules/data/projectCatalog.ts` — mocked project dataset; can be replaced with DB-backed API later.
- `src/modules/services/projectService.ts` — service layer that mediates data retrieval.
- `src/modules/layout/AppLayout.tsx` — page shell and top-level layout.
- `src/modules/loading/LoadingScreen.tsx` — UX placeholder with timed progress update.
- `src/modules/project-catalog/ProjectCatalog.tsx` — feature module for project browsing.
- `src/modules/project-catalog/ProjectCard.tsx` — reusable display component for each project.
- `src/types/index.ts` — shared type contracts ensuring strict typing across modules.

## Data flow / interaction between modules

1. `main.tsx` boots the app and renders `App`.
2. `App.tsx` loads configuration from `AppConfig` and fetches project data from `projectRepository`.
3. `projectRepository` reads mock data from `projectCatalog` and returns it as `ProjectSummary[]`.
4. `App.tsx` passes the loaded project list to `ProjectCatalog`.
5. `ProjectCatalog` renders a grid of `ProjectCard` components.
6. `LoadingScreen` is displayed for exactly 5 seconds before the catalog becomes visible.

## Example snippets

### Loading screen invocation

```tsx
return isLoading ? <LoadingScreen durationMs={5000} /> : content;
```

### Service abstraction

```ts
export const projectRepository = {
  getAllProjects: async (): Promise<ProjectSummary[]> => {
    return new Promise((resolve) => {
      window.setTimeout(() => resolve(projectCatalog), 250);
    });
  },
};
```

## Scalability and maintenance considerations

- `modules/services` can be replaced with real API clients without changing UI code.
- `types` keep data contracts consistent, reducing regression risk.
- `config` isolates environment or branding changes from business logic.
- Feature modules are independent, making it easy to add new pages like `StudentProfile`, `TrackProgress`, `Assessment`, `Analytics`, or `Notifications`.
- The architecture supports plug-and-play module addition: new feature module -> new service -> route / page integration.
- Separation of data, presentation, and config enables easy unit testing and debugging.
