# Quick Reference Card

## 📍 You Are Here
```
django_project/frontend/  ← React app (this directory)
```

## ⚡ Quick Commands

### Build & Deploy
```bash
pnpm build                      # Build React app → ../pkg/dist/
cd .. && python manage.py collectstatic --noinput  # Deploy to Django
```

### Development
```bash
pnpm dev                        # Dev server with hot reload
python manage.py runserver      # Django server (from project root)
```

### Check Status
```bash
pnpm check:integration          # Verify setup
ls -la ../pkg/dist/             # Check build output
ls -la ../staticfiles/react/    # Check deployed files
```

## 📂 File Locations

| What | Where |
|------|-------|
| React source | `frontend/src/` |
| Build output | `frontend/../pkg/dist/` |
| Scotia fonts | `django_project/static/fonts/` |
| Django template | `templates/trade/trades_report_react.html` |
| Deployed files | `staticfiles/react/` |

## 🎨 Scotia Fonts (Optional)

### 1. Place fonts:
```bash
# Copy to: django_project/static/fonts/
scotia_rg.ttf        # Regular (400)
scotia_lt.ttf        # Light (300)
scotia_bd.ttf        # Bold (700)
scotia_it.ttf        # Italic (400)
scotia_ltit.ttf      # Light Italic (300)
scotia_bdit.ttf      # Bold Italic (700)
scotia_headline.ttf  # Headline (700)
```

### 2. Uncomment:
- [ ] `src/styles/index.css` → `@import './scotia-fonts.css';`
- [ ] `src/styles/scotia-fonts.css` → All `@font-face` rules
- [ ] `src/styles/theme.css` → Font variables

### 3. Rebuild:
```bash
pnpm build && cd .. && python manage.py collectstatic --noinput
```

## 🔧 Trade Filters

4 columns supported:
1. **Own Entity** - Dropdown (from API)
2. **Maturity Date** - Date picker
3. **Legal Entity** - Text input
4. **Report Date** - Date picker

API: `{% url 'api_trade_filter_rules' %}`

See: `src/lib/django-api.ts` for usage

## 📚 Documentation

| Need | Read |
|------|------|
| Overall setup | [SETUP_COMPLETE.md](./SETUP_COMPLETE.md) |
| Folder structure | [FRONTEND_FOLDER_SETUP.md](./FRONTEND_FOLDER_SETUP.md) |
| Quick start | [DJANGO_QUICKSTART.md](./DJANGO_QUICKSTART.md) |
| Complete guide | [DJANGO_INTEGRATION.md](./DJANGO_INTEGRATION.md) |
| Fonts | [SCOTIA_FONTS_SETUP.md](./SCOTIA_FONTS_SETUP.md) |
| Testing | [INTEGRATION_CHECKLIST.md](./INTEGRATION_CHECKLIST.md) |

## 🐛 Quick Fixes

### Assets not loading (404)
```bash
pnpm build
cd .. && python manage.py collectstatic --clear --noinput
# Hard refresh: Cmd+Shift+R or Ctrl+Shift+R
```

### Fonts not showing
```bash
ls -la ../static/fonts/         # Check fonts exist
grep "scotia" src/styles/index.css  # Check uncommented
pnpm build && cd .. && python manage.py collectstatic
```

### Changes not appearing
```bash
pnpm build                      # Rebuild
cd .. && python manage.py collectstatic --clear --noinput
# Hard refresh browser
```

## ✅ Before Deploying

- [ ] `pnpm build` succeeds
- [ ] `../pkg/dist/manifest.json` exists
- [ ] Fonts in `../static/fonts/` (if using)
- [ ] Django migrations run
- [ ] URLs configured
- [ ] `collectstatic` succeeds
- [ ] Hard refresh browser
- [ ] Test beta toggle

## 🎯 Key URLs

```python
# Django URLs to configure:
/trades_report/                 # Main (routes to React or legacy)
/trades_report/legacy/          # Explicit legacy view
/api/beta-ui/toggle/           # Toggle beta preference
/api/trade-report/             # Trade data API
/api/trade-filter-rules/       # Filter rules API
```

## 🚀 Deployment Checklist

1. [ ] Build: `pnpm build`
2. [ ] Check: `ls ../pkg/dist/manifest.json`
3. [ ] Deploy: `python manage.py collectstatic`
4. [ ] Verify: `ls ../staticfiles/react/manifest.json`
5. [ ] Test: Visit `/trades_report/`
6. [ ] Enable beta for user in Django admin
7. [ ] Test beta UI works
8. [ ] Test toggle back to legacy

## 💡 Remember

- ✅ No manual copying (collectstatic handles it)
- ✅ Build to `../pkg/dist/` automatically
- ✅ 4 filter columns only
- ✅ Scotia fonts are optional (commented)
- ✅ External links go to Django
- ✅ Users can always toggle back

---

**Need more detail?** → [SETUP_COMPLETE.md](./SETUP_COMPLETE.md)

**Ready to start?** → Build, deploy, test!
