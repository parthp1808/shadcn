---
description: How to migrate and build the frontend for Django integration
---

# Django Hybrid Migration Workflow

Follow these steps to build and integrate the React islands into your Django project.

## 1. Environment Setup
Ensure your directory structure matches the expected hybrid layout:
- `ccl/frontend/src`: Contains the source code.
- `ccl/frontend/vite.config.ts`: Configured with `base: "/static/"`.
- `pkg/dist`: The target output directory for builds.

## 2. Local Development
To work on a specific feature island:
1. Open `src/main.tsx`.
2. Update the default export/render to point to the island you are working on.
3. Run:
```bash
npm run dev
```

## 3. Production Build
Prepare the bundles for Django:
// turbo
1. Run the production build:
```bash
npm run build
```
2. Verify that files like `trades-report-v2.js` exist in `pkg/dist/assets/`.

## 4. Django Static Update
Sync the assets with the Django static server:
// turbo
1. From the Django project root, collect static files:
```bash
python manage.py collectstatic --noinput
```

## 5. Deployment Verification
1. Access the Django URL (e.g., `/trades_report/`).
2. Verify the `X-CSRFToken` is present in the cookies.
3. Check the DevTools console to ensure `base: "/static/"` is correctly loading any dynamic chunks.
