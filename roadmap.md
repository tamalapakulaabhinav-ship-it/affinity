# Roadmap

All first-build tasks are done. Open, waiting on the owner:

- [ ] Connect the external FastAPI backend (replaces the earlier Flask plan): latest URL from owner is https://pushkaralu-pilgrim-connect-4.onrender.com; on 2026-12-11 it accepted connections but never answered any path (timeouts up to 4 min; likely the service fails to start or bind $PORT). The earlier -3 URL was an empty Render Static Site. Once /openapi.json answers: read it, map src/lib/api/* to its real endpoints and methods, set VITE_API_BASE_URL, update docs/flask-api.md
- [ ] Replace sample listings and approximate map positions with real ones
