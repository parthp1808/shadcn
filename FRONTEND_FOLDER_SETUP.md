# Django Frontend Folder Structure - Setup Summary

## 📁 Project Structure

Your Django project has this structure:

```
django_project/
├── frontend/                    ← React app (this directory)
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   └── ...
├── pkg/
│   └── dist/                    ← Vite build output (auto-generated)
│       ├── assets/
│       ├── manifest.json
│       └── ...
├── static/                      ← Your static files
│   └── fonts/                   ← Place Scotia fonts here
│       ├── scotia_bd.ttf
│       ├── scotia_headline.ttf
│       ├── scotia_bdit.ttf
│       └── scotia_it.ttf
├── staticfiles/                 ← Django collectstatic output
│   └── react/                   ← Collected React build files
└── templates/
    └── trade/
        └── trades_report_react.html
```

## 🔧 Configuration

### Vite Config (`vite.config.ts`)

```typescript
export default defineConfig({
  // ... other config
  base: '/static/react/',
  build: {
    outDir: '../pkg/dist',  // Builds to pkg/dist/
    manifest: true,
  },
})
```

**Why `../pkg/dist`?**
- React app is in `frontend/` folder
- `../` goes up one level to Django project root
- Builds to `pkg/dist/` where Django can find it

### Django Settings

Add to your `settings.py`:

```python
# Static files configuration
STATIC_URL = '/static/'
STATIC_ROOT = os.path.join(BASE_DIR, 'staticfiles')

STATICFILES_DIRS = [
    os.path.join(BASE_DIR, 'static'),      # Your static files
    os.path.join(BASE_DIR, 'pkg/dist'),    # React build output
]

# For production
STATICFILES_STORAGE = 'django.contrib.staticfiles.storage.ManifestStaticFilesStorage'
```

## 🚀 Build & Deploy Workflow

### Development

```bash
# Terminal 1: Django
cd django_project
python manage.py runserver

# Terminal 2: React with hot reload (optional)
cd frontend
pnpm dev
```

### Production Build

```bash
# From frontend/ directory
cd frontend
pnpm build

# This creates: ../pkg/dist/
# ├── assets/
# ├── manifest.json
# └── ...
```

### Deploy to Django

```bash
# From Django project root
cd django_project
python manage.py collectstatic --noinput

# This collects:
# pkg/dist/ → staticfiles/react/
```

**That's it!** No manual copying needed. Django's `collectstatic` handles everything.

## 📋 Trade Report Filters

The Trades Report supports 4 columns for filtering (from `reportfilterrules.py`):

1. **Own Entity** (`own`) - List/dropdown of own entities
2. **Maturity Date** (`maturity_date`) - Date picker
3. **Legal Entity** (`fac`) - Text input
4. **Report Date** (`valdate`) - Date picker

### Filter Rules API

Django endpoint: `{% url 'api_trade_filter_rules' %}`

Response format:
```json
{
  "fields": [
    {
      "id": "own",
      "type": "list",
      "label": "Own Entity",
      "list": [
        {"id": 1, "label": "ENT1"},
        {"id": 2, "label": "ENT2"}
      ]
    },
    {
      "id": "maturity_date",
      "type": "date",
      "label": "Maturity Date"
    },
    {
      "id": "fac",
      "type": "text",
      "label": "Legal Entity"
    },
    {
      "id": "valdate",
      "type": "date",
      "label": "Report Date"
    }
  ]
}
```

### Using Filters in React

```typescript
import { fetchTradeFilterRules } from '@/lib/django-api'

// Fetch filter rules
const filterRules = await fetchTradeFilterRules()

// Use in your filter component
filterRules.forEach(rule => {
  if (rule.type === 'list') {
    // Render dropdown with rule.list options
  } else if (rule.type === 'date') {
    // Render date picker
  } else if (rule.type === 'text') {
    // Render text input
  }
})
```

See `src/lib/django-api.ts` for complete API utilities.

## 🎨 Scotia Fonts

### Font Files Location

```
django_project/
└── static/
    └── fonts/
        ├── scotia_rg.ttf        ← Scotia Regular
        ├── scotia_lt.ttf        ← Scotia Light
        ├── scotia_bd.ttf        ← Scotia Bold
        ├── scotia_it.ttf        ← Scotia Italic
        ├── scotia_ltit.ttf      ← Scotia Light Italic
        ├── scotia_bdit.ttf      ← Scotia Bold Italic
        └── scotia_headline.ttf  ← Scotia Headline
```

### Enable Fonts

After placing font files:

1. **Uncomment in `src/styles/index.css`:**
   ```css
   @import './scotia-fonts.css';  /* ← Uncomment this */
   ```

2. **Uncomment all `@font-face` rules in `src/styles/scotia-fonts.css`**

3. **Uncomment font variables in `src/styles/theme.css`:**
   ```css
   --font-scotia: 'Scotia', 'Arial', 'sans-serif';
   --font-scotia-headline: 'Scotia Headline', 'Arial', 'sans-serif';
   ```

4. **Rebuild:**
   ```bash
   pnpm build
   python manage.py collectstatic --noinput
   ```

See **[SCOTIA_FONTS_SETUP.md](./SCOTIA_FONTS_SETUP.md)** for complete instructions.

## 📦 What Gets Deployed

After `pnpm build && python manage.py collectstatic`:

```
staticfiles/
├── react/
│   ├── assets/
│   │   ├── index-abc123.js      ← React app bundle
│   │   ├── index-xyz789.css     ← Styles
│   │   └── [chunks...]
│   └── manifest.json             ← Asset manifest
└── fonts/
    ├── scotia_bd.ttf             ← Your fonts
    ├── scotia_headline.ttf
    └── ...
```

## 🔄 Development Workflow

### Making Changes to React

```bash
cd frontend
# Make your changes
pnpm build
cd ..
python manage.py collectstatic --noinput
# Restart Django server
```

### Adding New Dependencies

```bash
cd frontend
pnpm add some-package
pnpm build
```

### Testing Build

```bash
cd frontend
pnpm build

# Check output
ls -la ../pkg/dist/

# Deploy and test
cd ..
python manage.py collectstatic --noinput
python manage.py runserver
# Visit http://localhost:8000/trades_report/
```

## 🐛 Common Issues

### "Assets not found" (404 errors)

**Cause**: Static files not collected or wrong path

**Fix**:
```bash
# Check build output exists
ls -la pkg/dist/manifest.json

# Collect static files
python manage.py collectstatic --clear --noinput

# Verify collected
ls -la staticfiles/react/manifest.json

# Check Django settings
# STATICFILES_DIRS should include pkg/dist
```

### Fonts not loading

**Cause**: Font files not in static folder or not collected

**Fix**:
```bash
# Verify font files
ls -la static/fonts/

# Collect static
python manage.py collectstatic --noinput

# Verify collected
ls -la staticfiles/fonts/

# Check font paths in scotia-fonts.css
# Should be: url('/static/fonts/scotia_bd.ttf')
```

### Changes not appearing

**Cause**: Browser cache or collectstatic not run

**Fix**:
```bash
# Rebuild
cd frontend && pnpm build && cd ..

# Collect with clear
python manage.py collectstatic --clear --noinput

# Hard refresh browser
# Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
```

## 📚 Documentation

- **[DJANGO_QUICKSTART.md](./DJANGO_QUICKSTART.md)** - Quick reference
- **[DJANGO_INTEGRATION.md](./DJANGO_INTEGRATION.md)** - Complete guide
- **[SCOTIA_FONTS_SETUP.md](./SCOTIA_FONTS_SETUP.md)** - Font setup
- **[INTEGRATION_CHECKLIST.md](./INTEGRATION_CHECKLIST.md)** - Testing checklist

## ✅ Quick Checklist

Before deploying:
- [ ] Fonts placed in `static/fonts/`
- [ ] Font imports uncommented (if using Scotia fonts)
- [ ] `pnpm build` runs successfully
- [ ] `pkg/dist/manifest.json` exists
- [ ] Django `STATICFILES_DIRS` includes `pkg/dist`
- [ ] `python manage.py collectstatic` runs without errors
- [ ] `staticfiles/react/manifest.json` exists
- [ ] Browser hard refresh to clear cache
- [ ] Test beta UI toggle works
- [ ] Test filters load from Django API

## 🎯 Summary

**Key Points:**
1. React app is in `frontend/` folder
2. Vite builds to `../pkg/dist/`
3. Django collectstatic handles deployment automatically
4. No manual file copying needed
5. Place Scotia fonts in `static/fonts/`
6. Filters fetched from Django API (4 columns supported)

---

**Questions?** Check the documentation files or run `pnpm check:integration` to verify setup.
