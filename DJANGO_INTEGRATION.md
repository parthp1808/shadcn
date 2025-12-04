# Django + React Integration Guide

This guide explains how to integrate the React UI with your Django application for gradual migration.

## Architecture Overview

The system allows users to toggle between the **Legacy UI** (Django/Jinja2/Bootstrap) and the **Beta UI** (React) on a per-page basis. Only the Trades Report page is currently migrated, with other pages remaining in Django.

## Setup Instructions

### 1. Install Dependencies

The React app already has all dependencies in `package.json`. Ensure they're installed:

```bash
pnpm install
```

### 2. Add Django Model for User Preferences

Add the `UserPreference` model to your Django app (see `django_models.py`):

```bash
# Copy the model code from django_models.py to your Django app's models.py
# For example: trade/models.py or accounts/models.py

# Then run migrations
python manage.py makemigrations
python manage.py migrate
```

### 3. Add Django Views

Add the views from `django_views.py` to your Django views file (e.g., `trade/views.py`).

### 4. Configure Django URLs

Update your Django `urls.py` to include the new routes:

```python
from django.urls import path
from . import views

urlpatterns = [
    # Main trades report - automatically routes based on preference
    path('trades_report/', views.trades_report_view, name='trades_report'),
    
    # Legacy version - explicit
    path('trades_report/legacy/', views.trades_report_legacy, name='trades_report_legacy'),
    
    # Beta UI toggle API
    path('api/beta-ui/toggle/', views.toggle_beta_ui, name='toggle_beta_ui'),
    path('api/beta-ui/status/', views.get_beta_ui_status, name='beta_ui_status'),
    
    # Your existing API endpoints remain unchanged
    path('api/trade-report/', views.ReportTableJSON.as_view(), name='api_trade_report'),
    # ... other existing URLs
]
```

### 5. Copy Django Template

Copy the template file to your Django templates directory:

```bash
# Copy templates/trade/trades_report_react.html to your Django templates folder
# Adjust paths as needed for your project structure
```

## Build Process

### Development

For development, you can run the Vite dev server alongside Django:

```bash
# Terminal 1: Django server
python manage.py runserver

# Terminal 2: Vite dev server
pnpm dev
```

In development mode, the template will load assets from `http://localhost:5173`.

### Production Build

Build the React app for production:

```bash
# From the frontend/ directory
pnpm build
```

This creates a `../pkg/dist/` directory with the following structure:
```
pkg/dist/
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── [other assets]
├── manifest.json
└── index.html
```

### Deploy to Django Static Files

Since your React app is in the `frontend/` folder and builds to `../pkg/dist`, Django's `collectstatic` will automatically handle the deployment:

```bash
# From your Django project root
python manage.py collectstatic --noinput
```

This will collect files from `pkg/dist/` to your `STATIC_ROOT` directory.

**No manual copying required!** The build output directory is already configured to work with Django's static files system.

### Configure Django to Load Vite Manifest

Update your Django view or create a context processor to load the Vite manifest:

```python
# utils.py or context_processors.py
import json
import os
from django.conf import settings

def load_vite_manifest():
    """Load Vite manifest.json to get hashed asset filenames"""
    manifest_path = os.path.join(settings.STATIC_ROOT or settings.STATICFILES_DIRS[0], 'react', 'manifest.json')
    
    try:
        with open(manifest_path, 'r') as f:
            manifest = json.load(f)
            return {
                'main': manifest['index.html']['file'],
                'css': manifest['index.html'].get('css', []),
            }
    except (FileNotFoundError, KeyError):
        return None

# Add to your view:
def trades_report_view(request):
    is_beta_ui = get_user_beta_ui_preference(request.user, 'trades_report')
    
    if is_beta_ui:
        return render(request, 'trade/trades_report_react.html', {
            'is_beta_ui': True,
            'VITE_MANIFEST': load_vite_manifest(),
        })
    else:
        return render(request, 'trade/filters.html', {
            'is_beta_ui': False,
        })
```

## How It Works

### User Flow

1. **User visits `/trades_report/`**
   - Django checks the user's beta UI preference
   - If OFF: Serves legacy `filters.html` template
   - If ON: Serves React app via `trades_report_react.html`

2. **User toggles beta UI**
   - Clicks "Beta UI" button in the header
   - React sends POST request to `/api/beta-ui/toggle/`
   - Django updates user preference in database
   - Page reloads to apply the change

3. **Navigation from React**
   - Links to other pages (Exposure Report, CORA) use full page navigation to Django URLs
   - Only Trades Report stays within React

### External Navigation

The sidebar navigation (`src/components/layout/nav-group.tsx`) handles external links automatically:

- Items with `external: true` trigger full page navigation (`window.location.href`)
- Items without `external` use TanStack Router for client-side navigation

### Preventing Bootstrap Interference

The React template (`trades_report_react.html`) is a standalone HTML file that:
- Does NOT extend any Django base template with Bootstrap
- Loads only React-specific assets
- Uses Tailwind CSS (which doesn't conflict with Bootstrap on other pages)

## Migrating Additional Pages

To migrate another page (e.g., Exposure Report):

1. **Add new route in React** (if not already present)
2. **Add field to UserPreference model**:
   ```python
   exposure_report_beta_ui = models.BooleanField(default=False)
   ```
3. **Update Django view** to check the preference
4. **Update sidebar** to remove `external: true` from that menu item
5. **Run migrations** and rebuild

## Testing

### Test Beta Toggle

1. Visit `/trades_report/` (should show legacy by default)
2. Enable beta UI toggle (you may need to add it to legacy template temporarily)
3. Refresh - should now show React UI
4. Click "Beta UI" button → "Switch to Classic View"
5. Should return to legacy UI

### Test Navigation

1. From React Trades Report, click "Exposure Report"
   - Should navigate to Django URL (full page load)
2. Click "Status Dashboard"
   - Should stay in React (if implemented) or go to Django
3. Click "Trades Report" while on Trades Report
   - Should stay in React (no navigation)

## Troubleshooting

### Assets Not Loading

- Check that `STATIC_URL` in Django settings is correct
- Verify `dist/` files copied to correct location
- Check browser console for 404 errors
- Ensure `base: '/static/react/'` in `vite.config.ts` matches your Django static path

### Beta Toggle Not Working

- Check Django migrations ran successfully
- Verify CSRF token is present in the template
- Check browser console for API errors
- Ensure user is authenticated

### Bootstrap CSS Conflicts

- Verify React template doesn't extend base template with Bootstrap
- Check that legacy templates still work (they should be unaffected)

## Production Considerations

1. **Cache Busting**: Vite automatically adds hashes to filenames
2. **CDN**: You can upload `dist/` assets to a CDN and update `base` URL
3. **Monitoring**: Add analytics to track beta UI adoption
4. **Rollback**: Users can always switch back via the toggle
5. **Performance**: React bundle is loaded only for beta users

## Future Enhancements

- Add user feedback form in beta UI
- Track which features users use most
- A/B testing between UIs
- Gradual rollout (enable beta for certain user groups)
- Auto-migration after beta period
