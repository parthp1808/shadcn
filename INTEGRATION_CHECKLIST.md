# Django React Integration Checklist

Use this checklist to ensure proper integration of the React UI into your Django project.

## ✅ Pre-Integration (One-Time Setup)

### Django Backend Setup
- [ ] Copy code from `django_models.py` to your Django app's `models.py`
  - [ ] Add `UserPreference` model
  - [ ] Add helper functions (`get_user_beta_ui_preference`, `set_user_beta_ui_preference`)
  - [ ] Import required dependencies

- [ ] Run Django migrations
  ```bash
  python manage.py makemigrations
  python manage.py migrate
  ```

- [ ] Copy code from `django_views.py` to your `views.py`
  - [ ] Add `trades_report_view`
  - [ ] Add `trades_report_legacy`
  - [ ] Add `toggle_beta_ui`
  - [ ] Add `get_beta_ui_status`

- [ ] Update Django `urls.py`
  ```python
  path('trades_report/', views.trades_report_view, name='trades_report'),
  path('trades_report/legacy/', views.trades_report_legacy, name='trades_report_legacy'),
  path('api/beta-ui/toggle/', views.toggle_beta_ui, name='toggle_beta_ui'),
  path('api/beta-ui/status/', views.get_beta_ui_status, name='beta_ui_status'),
  ```

- [ ] Copy `django_vite_utils.py` to your Django app
  - [ ] Add to utils.py or create new file
  - [ ] Update imports in views.py

- [ ] Copy `templates/trade/trades_report_react.html` to your Django templates
  - [ ] Adjust template path if needed
  - [ ] Update static file references if needed

### React Frontend Setup
- [ ] All React changes are already made:
  - [x] `vite.config.ts` updated
  - [x] `src/lib/navigation.ts` created
  - [x] `src/components/beta-ui-toggle.tsx` created
  - [x] `src/components/layout/header.tsx` updated
  - [x] External navigation handled in `nav-group.tsx`

## 🔨 Build and Deploy (Each Deployment)

### 1. Verify Integration
- [ ] Run integration check:
  ```bash
  pnpm check:integration
  # or
  python3 check_integration.py
  ```
- [ ] Fix any errors reported

### 2. Build React App
- [ ] Clean install dependencies (if needed):
  ```bash
  pnpm install
  ```
- [ ] Build production bundle:
  ```bash
  pnpm build:django
  # or
  pnpm build
  ```
- [ ] Verify `dist/` folder created
- [ ] Check `dist/manifest.json` exists

### 3. Deploy to Django
- [ ] Run deployment script:
  ```bash
  ./build_and_deploy.sh /path/to/django/static/react
  ```
  Or manually:
  ```bash
  cp -r dist/* /path/to/django/static/react/
  ```
- [ ] Verify files copied to Django static directory
- [ ] Check that images folder copied correctly

### 4. Django Static Files
- [ ] Collect Django static files:
  ```bash
  cd /path/to/django/project
  python manage.py collectstatic --noinput
  ```
- [ ] Verify files in `STATIC_ROOT/react/`

### 5. Restart and Test
- [ ] Restart Django development server:
  ```bash
  python manage.py runserver
  ```
  Or restart production server (gunicorn, uwsgi, etc.)

- [ ] Clear browser cache (Cmd+Shift+R / Ctrl+Shift+R)

## 🧪 Testing Checklist

### Basic Functionality
- [ ] Visit `/trades_report/` (should show legacy UI by default)
- [ ] User is authenticated and logged in
- [ ] Legacy page loads correctly with existing functionality

### Beta UI Toggle - Enable
- [ ] Enable beta UI for test user:
  - Option 1: Django admin → User Preferences → Set `trades_report_beta_ui = True`
  - Option 2: Django shell:
    ```python
    from django.contrib.auth.models import User
    from your_app.models import UserPreference
    user = User.objects.get(username='testuser')
    pref, _ = UserPreference.objects.get_or_create(user=user)
    pref.trades_report_beta_ui = True
    pref.save()
    ```
- [ ] Visit `/trades_report/` again
- [ ] React UI loads (check for modern design, Tailwind CSS)
- [ ] No console errors in browser developer tools
- [ ] Beta UI toggle button appears in header (top right)

### Beta UI Toggle - In React
- [ ] Click "Beta UI" button in header
- [ ] Modal opens with toggle switch
- [ ] Switch is ON (green/checked)
- [ ] Click "Switch to Classic View"
- [ ] Page redirects to legacy UI at `/trades_report/legacy/`
- [ ] Legacy UI loads correctly

### Beta UI Toggle - Via Modal
- [ ] Return to `/trades_report/` (should be legacy)
- [ ] Enable beta again via admin/shell
- [ ] Refresh page (should show React UI)
- [ ] Click "Beta UI" button
- [ ] Toggle switch to OFF
- [ ] Click "Done" or outside modal
- [ ] Page reloads and shows legacy UI

### Navigation - External Links
- [ ] In React UI, click "Exposure Report" in sidebar
- [ ] Page does full navigation to Django URL
- [ ] Check other external links (CORA, Risk Appetite, etc.)
- [ ] All navigate to Django pages (full page load)

### Navigation - Internal Links
- [ ] In React UI, click "Status Dashboard"
  - If implemented in React: Should navigate client-side (no page reload)
  - If not implemented: Should navigate to Django page
- [ ] Click "Trades Report" while on Trades Report
- [ ] Should stay on same page (no reload)

### Data Loading
- [ ] Verify trades data loads in React UI
- [ ] Check that filters work
- [ ] Test pagination
- [ ] Test search functionality
- [ ] Compare data with legacy UI (should be same source)

### Responsive Design
- [ ] Test on desktop (various screen sizes)
- [ ] Test on tablet (portrait and landscape)
- [ ] Test on mobile (various sizes)
- [ ] Sidebar collapses appropriately
- [ ] All buttons and controls accessible

### Browser Compatibility
- [ ] Test in Chrome/Edge
- [ ] Test in Firefox
- [ ] Test in Safari (if on Mac)
- [ ] Check for console errors in each

### Performance
- [ ] Page loads in reasonable time (<3 seconds)
- [ ] No memory leaks (check dev tools)
- [ ] Smooth animations and interactions
- [ ] Assets load from correct paths

### Security
- [ ] CSRF token present in requests
- [ ] API endpoints require authentication
- [ ] User preferences isolated per user
- [ ] No sensitive data in browser console

## 🐛 Troubleshooting

If tests fail, check:

### Assets Not Loading (404 errors)
- [ ] Verify `STATIC_URL` in Django settings matches `/static/`
- [ ] Check `dist/` files copied to correct directory
- [ ] Run `collectstatic` again
- [ ] Check `base: '/static/react/'` in `vite.config.ts`
- [ ] Clear browser cache completely

### Beta Toggle Not Working
- [ ] Check Django migrations ran: `python manage.py showmigrations`
- [ ] Verify `UserPreference` model exists in database
- [ ] Check CSRF token in template
- [ ] Look for API errors in browser console
- [ ] Check Django logs for 500 errors

### React UI Not Loading
- [ ] Verify `dist/manifest.json` exists
- [ ] Check Django template uses correct manifest loader
- [ ] Ensure user beta preference is set to True
- [ ] Check for JavaScript errors in console
- [ ] Verify all imports resolved correctly

### Bootstrap CSS Conflicts
- [ ] Confirm React template doesn't extend Django base
- [ ] Check React page only loads Tailwind CSS
- [ ] Legacy pages should still have Bootstrap

### External Links Not Working
- [ ] Verify `external: true` in `sidebar-data.ts`
- [ ] Check Django URLs are correct
- [ ] Test links manually by typing URL

## 📋 Production Deployment Checklist

### Before Deployment
- [ ] All tests pass on staging environment
- [ ] Code reviewed and approved
- [ ] Documentation updated
- [ ] Rollback plan prepared
- [ ] Beta UI disabled by default for all users

### Deployment Steps
- [ ] Build React app on build server
- [ ] Run deployment script
- [ ] Collect static files
- [ ] Deploy Django code changes
- [ ] Run migrations on production database
- [ ] Restart application servers
- [ ] Clear CDN cache (if using)
- [ ] Clear application cache

### Post-Deployment
- [ ] Smoke test: Visit `/trades_report/` (should show legacy)
- [ ] Enable beta for one test user
- [ ] Verify beta UI loads correctly
- [ ] Check application logs for errors
- [ ] Monitor error tracking (Sentry, etc.)

### Gradual Rollout
- [ ] Week 1: Enable for 5-10 power users
- [ ] Gather feedback, fix issues
- [ ] Week 2: Enable for 25% of users
- [ ] Monitor usage and errors
- [ ] Week 3: Enable for 50% of users
- [ ] Week 4: Enable for all users (default ON)

## 📊 Monitoring

Track these metrics:
- [ ] Beta UI adoption rate
- [ ] Toggle back to legacy rate
- [ ] Page load times (React vs Legacy)
- [ ] Error rates (JavaScript errors)
- [ ] User feedback/support tickets

## 🎉 Success Criteria

Integration is successful when:
- [ ] All tests pass
- [ ] Zero critical errors in logs
- [ ] Beta UI loads <3 seconds
- [ ] <5% of users toggle back to legacy
- [ ] Positive user feedback
- [ ] No increase in support tickets

## 📝 Notes

- Beta switch is per-user, per-page
- Users can always switch back to legacy
- Legacy UI remains fully functional
- External pages not affected by React
- Can migrate additional pages gradually

---

**Status Tracking**:
- Started: _______________
- Completed: _______________
- Deployed to Production: _______________
- Fully Migrated: _______________

**Team Members**:
- Backend Developer: _______________
- Frontend Developer: _______________
- QA Tester: _______________
- DevOps: _______________
