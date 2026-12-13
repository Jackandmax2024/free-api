# Jack's Static API
Free read-only JSON API on GitHub Pages: https://jackandmax2024.github.io/

## Setup
1. Create a **public** repo named exactly `Jackandmax2024.github.io`.
2. Upload everything in this folder (keep the `.nojekyll` and `.github` folders).
3. Settings → Pages → Deploy from branch → `main` / root.

## Add or edit data
Edit/add a file in `src/` (a JSON list of objects, each with an `id`), then run `python scripts/build.py`
(or just push: the GitHub Action rebuilds `api/v1/` automatically). A new `src/foo.json` becomes `/api/v1/foo.json`.

## Endpoints
- `/api/v1/index.json` all collections
- `/api/v1/status.json` health + counts
- `/api/v1/<collection>.json` whole collection
- `/api/v1/<collection>/<id>.json` one item
