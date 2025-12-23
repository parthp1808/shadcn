# Django Hybrid (Island) Integration Guide

This document outlines the strategy for integrating this React frontend into a Django project as a series of "Islands."

## 1. Architectural Concept
Instead of a single SPA, we use **React Islands**. Each major feature (e.g., Trades Report V2) is built as a standalone bundle and rendered into a specific Django template.

- **Routing**: Handled by Django `urls.py`.
- **Navigation**: Uses standard `<a>` tags (or the `Link` wrapper) to trigger full page reloads between islands.
- **State**: Each island is a fresh mount. Shared state (like EOD Date) is persisted via cookies or global Django context.

---

## 2. Frontend Configuration

### Vite Settings (`vite.config.ts`)
- **`base: '/static/'`**: Critical for ensuring asset paths resolve correctly within Django's static file structure.
- **`build.outDir`**: Set to your Django project's asset staging area (e.g., `../pkg/dist`).
- **`rollupOptions.input`**: Explicitly defines each entry point.
  ```ts
  input: {
    dashboard: 'src/entries/dashboard.tsx',
    'trades-report-v2': 'src/entries/trades-report-v2.tsx',
  }
  ```

### Link Wrapper (`src/components/link.tsx`)
Use the provided `Link` component for all navigation. It handles the logic of when to use an `<a>` tag (for Django transitions) vs. a router link (for future SPA growth).

---

## 3. Django Integration Steps

### Step A: Load the Assets
In your Django template (e.g., `trades_report_v2.html`), include the compiled JS and CSS:

```html
{% load static %}

<!-- React Root -->
<div id="root"></div>

<!-- React Bundle -->
<script type="module" src="{% static 'assets/trades-report-v2.js' %}"></script>
```

### Step B: Handle the Beta Toggle
Use the session-based approach for the `/api/beta-ui/toggle/` endpoint. This allows you to toggle the UI without modifying your User database model. When the user clicks "Switch to Classic," the frontend calls this API, updates the session, and reloads the page.

**Django View Logic (`views.py`):**
```python
def trades_report_view(request):
    # Default to False if not set in session
    if request.session.get('beta_ui_enabled', False):
        return render(request, 'frontend/trades_report_v2.html')
    else:
        return render(request, 'legacy/trades_report.html')
```

**Django API Toggle (`api.py`):**
```python
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['POST'])
def toggle_beta_ui(request):
    """
    Toggles the Beta UI preference in the user's session.
    Expects: {"enabled": bool}
    """
    enabled = request.data.get('enabled', False)
    request.session['beta_ui_enabled'] = enabled
    return Response({'status': 'success', 'beta_ui_enabled': enabled})
```

### Step C: API & CSRF
All API calls from React to Django must include the `X-CSRFToken` header.
- The `src/lib/django-api.ts` (if implemented) should automatically pull this from the `csrftoken` cookie.

---

## 4. Build & Deploy Workflow
1. Run `npm run build` in the frontend directory.
2. Vite outputs bundles to the `pkg/dist/assets/` folder.
3. Run `python manage.py collectstatic` in your Django project.
4. Django moves the assets to the final static production folder.

## 5. Summary of Folders
- `src/entries/`: The entry point for each Django page.
- `src/features/`: The core React logic.
- `src/components/`: Shared UI components.
- `src/hooks/use-nav-active.ts`: Ensures sidebar highlighting works without an SPA router.
