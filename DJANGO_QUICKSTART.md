# Django React Integration - Quick Start

This project integrates a React UI with Django for gradual migration. Users can toggle between legacy and beta UI on a per-page basis.

## 📁 Key Files Created

### React Side
- `vite.config.ts` - Updated with Django-specific build config
- `src/lib/navigation.ts` - Navigation utilities for external/internal links
- `src/components/beta-ui-toggle.tsx` - Beta UI toggle component
- `src/components/layout/header.tsx` - Updated to include beta toggle

### Django Side (Templates for Integration)
- `templates/trade/trades_report_react.html` - Django template for React app
- `django_models.py` - UserPreference model for beta UI settings
- `django_views.py` - Views for routing and beta toggle API
- `django_vite_utils.py` - Utilities for loading Vite manifest

### Documentation & Scripts
- `DJANGO_INTEGRATION.md` - Complete integration guide
- `build_and_deploy.sh` - Automated build and deploy script

## 🚀 Quick Setup

### 1. Django Setup

```bash
# Add UserPreference model to your Django app
# Copy code from django_models.py to your models.py

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Add views from django_views.py to your views.py

# Update urls.py with the new routes
```

### 2. Build React App

```bash
# Development
pnpm dev

# Production build
pnpm build

# Or use the automated script
./build_and_deploy.sh /path/to/django/static/react
```

### 3. Deploy to Django

```bash
# Copy built files to Django static directory
cp -r dist/* /path/to/django/static/react/

# Collect static files
python manage.py collectstatic

# Restart Django server
```

## 🎯 How It Works

### User Flow
1. User visits `/trades_report/`
2. Django checks user's beta UI preference (default: OFF)
3. If OFF → serves legacy template (`filters.html`)
4. If ON → serves React app (`trades_report_react.html`)

### Beta Toggle
- Button in React header allows toggling beta UI
- Calls Django API: `POST /api/beta-ui/toggle/`
- Preference saved to database per user
- Page reloads to apply change

### Navigation
- **External pages** (Exposure Report, CORA): Full page load to Django
- **React pages** (Trades Report): Client-side routing with TanStack Router
- Sidebar automatically handles both types with `external: true` flag

## 🔧 Configuration

### Vite Config (`vite.config.ts`)
```typescript
base: '/static/react/',     // Django static URL prefix
build: {
  outDir: '../pkg/dist',    // Django frontend folder structure
  manifest: true,           // Generate manifest.json
}
```

**Note**: The React app is in the `frontend/` folder of your Django project, and Vite builds to `../pkg/dist`. Django's `collectstatic` will automatically collect these files to the final static directory.

### Django URLs
```python
path('trades_report/', trades_report_view, name='trades_report'),
path('trades_report/legacy/', trades_report_legacy, name='trades_report_legacy'),
path('api/beta-ui/toggle/', toggle_beta_ui, name='toggle_beta_ui'),
```

## 📦 Build Output

After running `pnpm build`:
```
pkg/dist/                        # Output directory (Django collectstatic will handle)
├── assets/
│   ├── index-[hash].js         # Main React bundle
│   ├── index-[hash].css        # Styles
│   └── [chunks...]             # Code-split chunks
├── manifest.json               # Asset manifest
└── index.html                  # Build reference (not used)
```

**Note**: No need to manually copy files after build. Django's `collectstatic` command will automatically collect from `pkg/dist/` to your final static directory.

## 🔍 Key Features

### Beta UI Toggle Component
- Located in header (top right)
- Shows current status (ON/OFF badge)
- Modal with:
  - Toggle switch
  - "What's New" section
  - "Switch to Classic View" button

### Gradual Migration
- Only Trades Report migrated initially
- Other pages remain in Django (full page navigation)
- Each page can be migrated independently
- Users can always switch back to legacy UI

### No Bootstrap Conflicts
- React template doesn't extend Django base
- Standalone HTML with only React assets
- Tailwind CSS (no conflicts with Bootstrap on legacy pages)

## 📊 Migration Checklist (for additional pages)

- [ ] Create React route and components
- [ ] Add `{page}_beta_ui` field to UserPreference model
- [ ] Run migrations
- [ ] Update Django view to check preference
- [ ] Create `{page}_react.html` template
- [ ] Remove `external: true` from sidebar menu
- [ ] Test toggle functionality
- [ ] Build and deploy

## 🐛 Troubleshooting

**Assets not loading?**
- Check `dist/` copied to correct static directory
- Verify `STATIC_URL` in Django settings
- Clear browser cache (Cmd+Shift+R)

**Beta toggle not working?**
- Check CSRF token in template
- Verify migrations ran successfully
- Check browser console for API errors

**External links not working?**
- Verify `external: true` flag in sidebar-data.ts
- Check Django URLs are correct

## 📚 Documentation

- **Full Guide**: See `DJANGO_INTEGRATION.md`
- **Models**: See `django_models.py`
- **Views**: See `django_views.py`
- **Utils**: See `django_vite_utils.py`

## 🎓 Development Workflow

### Development Mode
```bash
# Terminal 1: Django
python manage.py runserver

# Terminal 2: React (optional for live reload)
pnpm dev
```

Set environment variable for Django to use Vite dev server:
```bash
export VITE_DEV_MODE=true
```

### Production Deployment
```bash
# Build
pnpm build

# Deploy
./build_and_deploy.sh /path/to/django/static/react

# Django collect static
python manage.py collectstatic --noinput
```

## 💡 Tips

- Start with beta toggle OFF for all users initially
- Enable for power users first to get feedback
- Monitor adoption with analytics
- Keep legacy UI maintained during transition
- Document React component APIs for team

## 🔐 Security Notes

- CSRF token required for beta toggle API
- User preferences stored per authenticated user
- No sensitive data in window.DJANGO_CONTEXT
- Static files can be CDN-served safely

## 📈 Next Steps

1. Test the integration thoroughly
2. Enable beta UI for yourself
3. Gather user feedback
4. Fix issues and iterate
5. Gradually migrate other pages
6. Eventually remove legacy code

---

For detailed instructions, see `DJANGO_INTEGRATION.md`
