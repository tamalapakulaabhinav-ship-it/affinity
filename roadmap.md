# Roadmap

All first-build tasks are done. Open, waiting on the owner:

- [ ] Connect the external FastAPI backend (replaces the earlier Flask plan): URL given is https://pushkaralu-pilgrim-connect-3.onrender.com but on 2026-12-11 every path returned 404 with header x-render-routing: static-no-asset (an empty Render Static Site, no FastAPI running); once it serves, read its /openapi.json, map src/lib/api/* to its real endpoints and methods, set VITE_API_BASE_URL, update docs/flask-api.md
- [ ] Replace sample listings and approximate map positions with real ones
