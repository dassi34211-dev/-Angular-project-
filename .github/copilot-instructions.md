## Purpose

Help an AI coding agent be immediately productive in this Angular workspace by describing the project architecture, developer workflows, and concrete edit patterns.

## Quick start (commands you can run)
- Start dev server: `npm start` (runs `ng serve`, opens at http://localhost:4200)
- Build (production): `npm run build` (note: `angular.json` sets the default build configuration to `production`)
- Build (watch/dev): `npm run watch` (uses `--configuration development`)
- Unit tests: `npm test` (Karma + Jasmine; tsconfig for tests is `tsconfig.spec.json`)

## High-level architecture
- Modern Angular (v20+) using standalone components and `bootstrapApplication` (no NgModule). Entry point: `src/main.ts` which calls `bootstrapApplication(AppComponent, appConfig)`.
- Global app config lives in `src/app/app.config.ts`. Providers include `provideRouter(routes)` and change-detection helpers (see `provideZoneChangeDetection`).
- Routes are declared in `src/app/app.routes.ts` (currently an empty `Routes = []`). Add standalone components to the routes array and wire `provideRouter(routes)` in the app config.
- UI feature example: `src/app/tasks/TasksComponent` is a standalone component (decorator `standalone: true`) and is imported directly by `AppComponent`.

## Project-specific patterns & conventions
- Standalone components only. When adding a feature/component, set `standalone: true` and import the component where used (e.g., `AppComponent` imports `TasksComponent`). Do NOT add NgModule scaffolding.
- Routing: update `src/app/app.routes.ts`. Example:

  ```ts
  import { Routes } from '@angular/router';
  import { TasksComponent } from './tasks/tasks.component';

  export const routes: Routes = [
    { path: 'tasks', component: TasksComponent }
  ];
  ```

- App providers: to add global providers (e.g., HTTP interceptors, global services) modify `src/app/app.config.ts` and keep `provideRouter(routes)` there.
- Assets: put static assets in `public/` (see `angular.json` assets glob). Global styles live at `src/styles.css`.

## Build & test nuances discovered here
- `angular.json` sets `build.defaultConfiguration` to `production`, so `npm run build` produces a production build with hashing. For a dev build use `npm run watch` or `ng build --configuration development`.
- Tests run with Karma (`karma.conf` is provided by Angular CLI scaffolding). Use `npm test` to run unit tests.

## Files to edit for common tasks (quick map)
- Add a route: `src/app/app.routes.ts` and ensure `app.config.ts` still imports `routes`.
- Add a standalone component: `src/app/<feature>/<feature>.component.ts` (use `standalone: true`) and import it in `AppComponent` or add to routes.
- Change bootstrapping/providers: `src/main.ts` and `src/app/app.config.ts`.
- Update assets: `public/` (referenced in `angular.json`).

## Examples of small edits
- Add route and link from `AppComponent` to load `TasksComponent` via router-outlet (if you add routing views). The current `AppComponent` imports `TasksComponent` directly as a quick demo instead of using router-outlet.

## Tooling and versions
- Angular CLI: `@angular/cli` ^20.3.8 (see `package.json`).
- TypeScript target and configs live in `tsconfig*.json` files at the repo root.

## What to avoid / common pitfalls
- Do not introduce NgModules; follow the standalone-component approach used across the repo.
- When modifying assets, remember `angular.json` maps `public/` into the app build.
- Be mindful that `ng build` defaults to production unless `--configuration development` is specified.

## When you need more context
- Inspect these files first: `src/main.ts`, `src/app/app.config.ts`, `src/app/app.routes.ts`, `src/app/app.component.ts`, `src/app/tasks/tasks.component.ts`, `angular.json`, and `package.json`.

If anything here is unclear or you'd like more examples (e.g., adding a lazy-loaded route or a unit test example), tell me which area to expand.
