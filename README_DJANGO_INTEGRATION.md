# React + Django Integration with Beta UI Switch

This project implements a **gradual migration strategy** from Django/Jinja2/Bootstrap to React/Tailwind, allowing users to toggle between legacy and modern UI on a per-page basis.

## 🎯 Overview

```
┌─────────────────────────────────────────────────────────┐
│                    User visits /trades_report/          │
└─────────────────────┬───────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────┐
│  Django checks UserPreference.trades_report_beta_ui     │
└─────────────────────┬───────────────────────────────────┘
                      │
         ┌────────────┴────────────┐
         │                         │
         ▼                         ▼
    ┌────────┐                ┌────────┐
    │ False  │                │  True  │
    └───┬────┘                └────┬───┘
        │                          │
        ▼                          ▼
┌──────────────────┐      ┌──────────────────┐
│   Legacy UI      │      │    React UI      │
│   (Bootstrap)    │      │   (Tailwind)     │
│                  │      │                  │
│ filters.html     │      │ trades_report_   │
│                  │      │ react.html       │
│ - Jinja2         │      │ - React          │
│ - jQuery         │      │ - TypeScript     │
│ - DataTables     │      │ - TanStack       │
└──────────────────┘      └─────────┬────────┘
                                    │
                          ┌─────────┴─────────┐
                          │  Beta UI Toggle   │
                          │   (in header)     │
                          └─────────┬─────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
                    ▼               ▼               ▼
              Switch OFF      Keep Beta       Switch to
              → Reload        UI ON         Classic View
              to Legacy                     → /legacy/
```

## 🚀 Quick Setup

### 1. Build React App

```bash
cd frontend
pnpm install
pnpm build
```

This creates `../pkg/dist/` with the React bundle.

### 2. Deploy to Django

```bash
cd ..  # Back to Django project root
python manage.py collectstatic --noinput
```

Django automatically collects from `pkg/dist/` to `staticfiles/`.

### 3. Place Scotia Fonts (Optional)

```bash
# Copy font files to:
django_project/static/fonts/
├── scotia_bd.ttf
├── scotia_headline.ttf
├── scotia_bdit.ttf
└── scotia_it.ttf
```

Then uncomment font imports in React (see SCOTIA_FONTS_SETUP.md).

### 4. Complete Django Setup

See **[DJANGO_QUICKSTART.md](./DJANGO_QUICKSTART.md)** for:
- Adding UserPreference model
- Adding views and URLs
- Creating templates

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| **[DJANGO_QUICKSTART.md](./DJANGO_QUICKSTART.md)** | Quick reference guide |
| **[DJANGO_INTEGRATION.md](./DJANGO_INTEGRATION.md)** | Complete integration guide |
| **[INTEGRATION_SUMMARY.md](./INTEGRATION_SUMMARY.md)** | What was implemented |
| **[INTEGRATION_CHECKLIST.md](./INTEGRATION_CHECKLIST.md)** | Step-by-step checklist |

## 🗂️ Key Files

### Django Integration Files (Templates)
```
django_models.py              # UserPreference model
django_views.py               # Views and API endpoints
django_vite_utils.py          # Vite manifest loader
templates/trade/
  └── trades_report_react.html # React app template
```

### React Components (Implemented)
```
src/
├── components/
│   ├── beta-ui-toggle.tsx         # Beta UI toggle component
│   └── layout/
│       └── header.tsx             # Updated with toggle button
├── lib/
│   └── navigation.ts              # External/internal navigation
└── vite.config.ts                 # Django build config
```

### Build & Deploy
```
build_and_deploy.sh           # Automated deployment script
check_integration.py          # Integration status checker
```

## 🎨 Features

### ✨ For Users
- **Seamless Toggle**: Switch between legacy and modern UI anytime
- **Persistent Preference**: Choice saved per user
- **No Data Loss**: Same data source for both UIs
- **Fallback Available**: Can always return to legacy UI

### 🛠️ For Developers
- **Gradual Migration**: Migrate one page at a time
- **No Breaking Changes**: Legacy code untouched
- **Clear Separation**: React and Django clearly separated
- **Easy to Extend**: Add more pages with same pattern

### 📊 For Project
- **Reduced Risk**: Users can fall back if issues occur
- **User Feedback**: Gather feedback before full migration
- **Monitor Adoption**: Track who uses what
- **Smooth Transition**: No "big bang" migration

## 🔄 Development Workflow

### Development Mode
```bash
# Terminal 1: Django
cd django_project
python manage.py runserver

# Terminal 2: React (optional, for live reload)
cd frontend
pnpm dev
```

### Production Deployment
```bash
# Build and deploy
cd frontend
pnpm build
cd ..
python manage.py collectstatic --noinput

# Restart Django server
```

## 🎯 Key Features

### 📊 Trade Report Filters
Supports 4 filter columns from Django API:
- **Own Entity** (dropdown)
- **Maturity Date** (date picker)
- **Legal Entity** (text input)
- **Report Date** (date picker)

Filter rules fetched from: `{% url 'api_trade_filter_rules' %}`

See `src/lib/django-api.ts` for API utilities.

### 🎨 Scotia Bank Fonts
Custom Scotia fonts supported with commented code:
- Place `.ttf` files in `static/fonts/`
- Uncomment imports in `src/styles/index.css`
- See **[SCOTIA_FONTS_SETUP.md](./SCOTIA_FONTS_SETUP.md)**

```
Phase 1: Beta Launch (Current)
├── Trades Report available in React
├── Beta OFF by default
├── Enable for testers
└── Gather feedback

Phase 2: Gradual Rollout
├── Fix issues
├── Enable for more users
├── Add more pages
└── Monitor adoption

Phase 3: Default Beta
├── Beta ON by default
├── Keep legacy as fallback
└── Encourage beta usage

Phase 4: Legacy Removal
├── After 90%+ adoption
├── Remove legacy UI
└── Clean up code
```

## 🎯 How It Works

### Architecture
```
                    ┌─────────────────┐
                    │  Django Server  │
                    └────────┬────────┘
                             │
         ┌───────────────────┼───────────────────┐
         │                   │                   │
         ▼                   ▼                   ▼
  ┌──────────┐      ┌─────────────┐    ┌─────────────┐
  │  Views   │      │  Templates  │    │  Static     │
  │          │      │             │    │  Files      │
  │ - Route  │      │ - Legacy    │    │             │
  │   based  │      │ - React     │    │ - React     │
  │   on     │      │             │    │   bundle.js │
  │   pref   │      │             │    │ - styles    │
  └──────────┘      └─────────────┘    └─────────────┘
       │                   │                   │
       │                   │                   │
       └───────────────────┼───────────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │   Browser   │
                    │             │
                    │ Django or   │
                    │ React UI    │
                    └─────────────┘
```

### Navigation Handling
```
React App
├── Internal Links (React Pages)
│   └── TanStack Router → Client-side navigation
│
└── External Links (Django Pages)
    └── window.location.href → Full page load
```

### Beta Toggle API
```
POST /api/beta-ui/toggle/
{
  "page": "trades_report",
  "enabled": true
}
↓
Save to UserPreference model
↓
Return success
↓
Reload page to apply
```

## 🔧 Development

### Development Mode
Run both servers simultaneously:

```bash
# Terminal 1: Django
python manage.py runserver

# Terminal 2: React (with live reload)
pnpm dev
```

Set environment variable to use Vite dev server:
```bash
export VITE_DEV_MODE=true
```

### Production Build
Single command build and deploy:
```bash
pnpm build:django && ./build_and_deploy.sh /path/to/static
```

## 🧪 Testing

### Quick Test
```bash
# 1. Enable beta for your user
python manage.py shell
>>> from django.contrib.auth.models import User
>>> from your_app.models import UserPreference
>>> user = User.objects.get(username='yourusername')
>>> pref, _ = UserPreference.objects.get_or_create(user=user)
>>> pref.trades_report_beta_ui = True
>>> pref.save()

# 2. Visit /trades_report/
# Should see React UI with beta toggle button

# 3. Click toggle to switch back to legacy
```

### Full Test Suite
See **[INTEGRATION_CHECKLIST.md](./INTEGRATION_CHECKLIST.md)** for complete testing checklist.

## 📦 What's Included

### ✅ Implemented
- [x] Vite build configuration for Django
- [x] Django template for React app
- [x] UserPreference model with beta switches
- [x] Django views for routing
- [x] Beta UI toggle API
- [x] Beta toggle React component
- [x] External/internal navigation handling
- [x] Build and deploy scripts
- [x] Integration checker
- [x] Complete documentation

### 🔮 Future Enhancements
- [ ] Additional pages (Exposure Report, etc.)
- [ ] User feedback form in beta UI
- [ ] Analytics for adoption tracking
- [ ] A/B testing framework
- [ ] Automated rollback mechanism

## 🐛 Troubleshooting

**Assets not loading?**
```bash
# Check build output
ls -la dist/

# Verify deployment
ls -la /path/to/django/static/react/

# Collect static
python manage.py collectstatic --noinput

# Clear cache
# Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows/Linux)
```

**Beta toggle not working?**
```bash
# Check migrations
python manage.py showmigrations

# Verify model exists
python manage.py shell
>>> from your_app.models import UserPreference
>>> UserPreference.objects.count()
```

See **[DJANGO_INTEGRATION.md](./DJANGO_INTEGRATION.md)** for more troubleshooting.

## 📞 Support

1. **Check Documentation**: Read the relevant guide
2. **Run Checker**: `pnpm check:integration`
3. **Browser Console**: Check for JavaScript errors
4. **Django Logs**: Check for server-side errors
5. **Test Environment**: Try in fresh browser profile

## 🤝 Contributing

When adding new pages:
1. Create React route and components
2. Add field to UserPreference model
3. Update Django view for routing
4. Update sidebar data (remove `external: true`)
5. Test toggle functionality
6. Document in migration guide

## 📄 License

Same as the main project.

---

## 🎓 Next Steps

1. **Review**: Read [DJANGO_QUICKSTART.md](./DJANGO_QUICKSTART.md)
2. **Check**: Run `pnpm check:integration`
3. **Setup**: Follow Django setup instructions
4. **Build**: Run `pnpm build:django`
5. **Deploy**: Use `./build_and_deploy.sh`
6. **Test**: Follow [INTEGRATION_CHECKLIST.md](./INTEGRATION_CHECKLIST.md)

**Questions?** See [DJANGO_INTEGRATION.md](./DJANGO_INTEGRATION.md) for detailed explanations.
