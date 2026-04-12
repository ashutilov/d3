# d3-sandbox

Small **D3 v7** playground built with **Vite**, **TypeScript**, and **Vitest**.

**Node:** **20.19+** (Vite 7 and ESLint 9). If you use [mise](https://mise.jdx.dev/), run `mise install` to use [`.mise.toml`](.mise.toml) (`node 20.19.3`).

## Scripts

| Command | Description |
|--------|-------------|
| `yarn dev` | Local dev server (default: http://localhost:5173) |
| `yarn build` | Production build → `dist/` |
| `yarn preview` | Serve the production build locally |
| `yarn lint` | ESLint on `.ts` files |
| `yarn lint:fix` | ESLint with `--fix` |
| `yarn typecheck` | TypeScript (`tsc --noEmit`) |
| `yarn test` | Vitest watch mode |
| `yarn test:run` | Vitest single run (used in CI) |

## GitHub Pages

This repo is set up for **project pages** (`https://<user>.github.io/<repo>/`). The Vite `base` path in `vite.config.ts` must match your GitHub repository name (currently `/d3/`). Pushes to `main` or `master` run `.github/workflows/pages.yml`, which tests, builds, and deploys via GitHub Actions.

## Layout

- `src/main.ts` — app entry
- `data/` — typed sample datasets
- `public/assets/` — static assets (e.g. CSS)

Package manager: **Yarn** (lockfile: `yarn.lock`).
