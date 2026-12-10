# frontend-playground

The **same demo app built 5 times** — once in each major frontend framework — so you can compare them on identical features, data, and styling.

Live demo app: **Skill Showcase**

## What the demo does

- Header with title and a dark / light theme toggle
- Search box that live-filters the skill list
- Skills grouped by category: Frontend, Backend, Mobile, Database, Blockchain, Design & Creative, Content & Business
- Click a skill to favourite / unfavourite it, with a favourites counter
- A simple counter with **+** / **−** / **Reset**

All 54 skills from the profile are included, grouped sensibly — see `apps/*/src/data.*` (the same data in every app).

## Comparison

| App | Framework | Language | State management | Build tool | Run |
| --- | --- | --- | --- | --- | --- |
| `apps/react` | React 18 | TypeScript | Redux Toolkit | Vite | `npm install && npm run dev` |
| `apps/vue` | Vue 3 | TypeScript | Pinia | Vite | `npm install && npm run dev` |
| `apps/svelte` | Svelte 4 | TypeScript | Svelte stores | Vite | `npm install && npm run dev` |
| `apps/solid` | SolidJS 1 | TypeScript | Signals | Vite | `npm install && npm run dev` |
| `apps/angular` | Angular 18 | TypeScript | Component state (signals-style class state) | Angular CLI | `npm install && npm run dev` |

The same spec is implemented 5 times: same layout, same skill data, same features. Differences are only the idiomatic way each framework does state, templating, and reactivity.

## Folder structure

```
frontend-playground/
├── apps/
│   ├── react/     # React + TypeScript + Vite + Redux Toolkit
│   ├── vue/       # Vue 3 + TypeScript + Vite + Pinia
│   ├── svelte/    # Svelte + TypeScript + Vite
│   ├── solid/     # SolidJS + TypeScript + Vite
│   └── angular/   # Angular + TypeScript (standalone components)
├── README.md
├── LICENSE
└── .gitignore
```

## How to run each app

```bash
cd apps/react    # or vue, svelte, solid, angular
npm install
npm run dev
```

Then open the URL Vite / Angular prints (usually http://localhost:5173 for Vite apps, http://localhost:4200 for Angular).

To build for production:

```bash
npm run build
```

## Screenshots

Screenshots are not included yet — run any app locally and add screenshots to `docs/` if you want to show the UI here.

## License

MIT — see [LICENSE](LICENSE).
