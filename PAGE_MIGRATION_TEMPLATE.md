# Page Migration Template

Use this template when migrating additional pages from Django to React.

## Page: _______________ (e.g., Exposure Report)

### Status: [ ] Not Started  [ ] In Progress  [ ] Testing  [ ] Complete

---

## 1. Planning Phase

### Current State Assessment
- [ ] Document current Django view location: `_____________________`
- [ ] Document current template location: `_____________________`
- [ ] List current features:
  - [ ] _____________________
  - [ ] _____________________
  - [ ] _____________________
- [ ] List current API endpoints used: `_____________________`
- [ ] Identify JavaScript dependencies (jQuery plugins, etc.)
- [ ] Screenshot current UI for reference

### Migration Scope
- [ ] Define what to migrate:
  - [ ] Keep exact functionality ✓
  - [ ] Improve UX during migration ✓
  - [ ] Add new features ✗ (separate task)

### Dependencies
- [ ] List required APIs:
  - [ ] _____________________
  - [ ] _____________________
- [ ] List shared components needed:
  - [ ] _____________________
  - [ ] _____________________

---

## 2. React Implementation

### Create React Route
- [ ] Create route file: `src/routes/{page_name}/index.tsx`
  ```tsx
  import { createFileRoute } from '@tanstack/react-router'
  import { PageComponent } from '@/features/{page_name}'

  export const Route = createFileRoute('/{page_name}/')({
    component: PageComponent,
  })
  ```

### Create Feature Components
- [ ] Create feature directory: `src/features/{page_name}/`
- [ ] Implement main component: `src/features/{page_name}/index.tsx`
- [ ] Implement sub-components as needed:
  - [ ] `components/data-table.tsx`
  - [ ] `components/filters.tsx`
  - [ ] `components/{other}.tsx`

### API Integration
- [ ] Create API client: `src/features/{page_name}/api.ts`
- [ ] Add React Query hooks
- [ ] Test API calls
- [ ] Handle loading states
- [ ] Handle error states

### Testing React Component
- [ ] Component renders without errors
- [ ] Data loads correctly
- [ ] Filters work
- [ ] Pagination works
- [ ] Search works
- [ ] Export/download works (if applicable)
- [ ] Responsive on mobile
- [ ] Matches legacy functionality

---

## 3. Django Model Update

### Add Beta UI Field
- [ ] Open your Django app's `models.py`
- [ ] Add field to `UserPreference` model:
  ```python
  {page_name}_beta_ui = models.BooleanField(
      default=False,
      help_text="Enable beta React UI for {Page Name} page"
  )
  ```
- [ ] Update helper functions if needed
- [ ] Run migrations:
  ```bash
  python manage.py makemigrations
  python manage.py migrate
  ```

---

## 4. Django View Update

### Create Routing View
- [ ] Open your Django app's `views.py`
- [ ] Add routing view:
  ```python
  @login_required
  def {page_name}_view(request):
      is_beta_ui = get_user_beta_ui_preference(request.user, '{page_name}')
      
      if is_beta_ui:
          return render(request, '{app}/{page_name}_react.html', {
              'is_beta_ui': True,
          })
      else:
          return render(request, '{app}/{page_name}_legacy.html', {
              'is_beta_ui': False,
          })
  ```

### Add Legacy Fallback View
- [ ] Add explicit legacy view:
  ```python
  @login_required
  def {page_name}_legacy(request):
      return render(request, '{app}/{page_name}_legacy.html', {
          'is_beta_ui': False,
      })
  ```

### Update URLs
- [ ] Update `urls.py`:
  ```python
  path('{page_name}/', views.{page_name}_view, name='{page_name}'),
  path('{page_name}/legacy/', views.{page_name}_legacy, name='{page_name}_legacy'),
  ```

---

## 5. Django Template Creation

### Create React Template
- [ ] Copy `templates/trade/trades_report_react.html` as base
- [ ] Rename to `templates/{app}/{page_name}_react.html`
- [ ] Update title: `<title>AlgoX - {Page Name} (Beta)</title>`
- [ ] Update context variables if needed:
  ```html
  <script>
      window.DJANGO_CONTEXT = {
          user: { /* ... */ },
          apiBaseUrl: "{% url 'api_{page_name}' %}",
          legacyUrl: "{% url '{page_name}_legacy' %}",
          // Add page-specific context here
      };
  </script>
  ```

### Rename Existing Template
- [ ] Rename current template from `{page_name}.html` to `{page_name}_legacy.html`
- [ ] Verify legacy template still works

---

## 6. Navigation Update

### Update Sidebar Configuration
- [ ] Open `src/components/layout/data/sidebar-data.ts`
- [ ] Find the menu item for this page
- [ ] Remove `external: true` property:
  ```typescript
  {
    title: '{Page Name}',
    url: '/{page_name}',
    icon: SomeIcon,
    // Remove: external: true,  ← DELETE THIS LINE
  },
  ```

---

## 7. Build and Deploy

### Build React App
- [ ] Run build command:
  ```bash
  pnpm build:django
  ```
- [ ] Check for build errors
- [ ] Verify `dist/manifest.json` created

### Deploy to Django
- [ ] Run deployment script:
  ```bash
  ./build_and_deploy.sh /path/to/django/static/react
  ```
- [ ] Collect static files:
  ```bash
  python manage.py collectstatic --noinput
  ```
- [ ] Restart Django server

---

## 8. Testing Phase

### Functional Testing
- [ ] Visit `/{page_name}/` (should show legacy by default)
- [ ] Enable beta UI for test user
- [ ] Refresh page (should show React UI)
- [ ] Test all features match legacy:
  - [ ] Data loading
  - [ ] Filtering
  - [ ] Sorting
  - [ ] Pagination
  - [ ] Search
  - [ ] Export/download
  - [ ] Any special features
- [ ] Toggle back to legacy (verify works)
- [ ] Toggle to beta again (verify works)

### Navigation Testing
- [ ] Click this page's link from other React pages
  - [ ] Should stay in React (no page reload)
- [ ] Click external links from this page
  - [ ] Should navigate to Django (full page load)
- [ ] Click this page's link from Django pages
  - [ ] Should load appropriately based on preference

### Cross-Browser Testing
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari (if on Mac)

### Responsive Testing
- [ ] Desktop (large screen)
- [ ] Desktop (small screen)
- [ ] Tablet (portrait)
- [ ] Tablet (landscape)
- [ ] Mobile (various sizes)

### Performance Testing
- [ ] Page load time <3 seconds
- [ ] Smooth interactions
- [ ] No console errors
- [ ] No memory leaks

---

## 9. User Acceptance Testing

### Beta Users
- [ ] Select 5-10 power users
- [ ] Enable beta for them
- [ ] Provide feedback form/channel
- [ ] Monitor for issues

### Gather Feedback
- [ ] What do users like?
- [ ] What do users dislike?
- [ ] Any bugs or issues?
- [ ] Performance concerns?
- [ ] Feature requests?

### Address Issues
- [ ] Fix critical bugs
- [ ] Improve based on feedback
- [ ] Document known issues

---

## 10. Gradual Rollout

### Week 1: Power Users (5-10 users)
- [ ] Enable beta UI
- [ ] Gather feedback
- [ ] Fix critical issues

### Week 2: Early Adopters (25% of users)
- [ ] Enable for more users
- [ ] Monitor adoption
- [ ] Check error rates

### Week 3: Majority (50% of users)
- [ ] Enable for half the users
- [ ] Compare metrics (legacy vs beta)
- [ ] Address any concerns

### Week 4: All Users (100%)
- [ ] Enable beta by default
- [ ] Keep legacy as fallback
- [ ] Monitor toggle-back rate

---

## 11. Completion

### Metrics to Track
- [ ] Beta UI adoption rate: ____%
- [ ] Toggle back to legacy rate: ____%
- [ ] Page load time improvement: ____%
- [ ] Error rate: ____%
- [ ] User satisfaction score: ____/10

### Documentation
- [ ] Update API documentation
- [ ] Update user guide
- [ ] Document any differences from legacy
- [ ] Update team wiki/confluence

### Code Cleanup (After 90%+ adoption)
- [ ] Remove legacy template (or mark deprecated)
- [ ] Remove toggle functionality
- [ ] Update routing to always use React
- [ ] Clean up unused code

---

## Notes

### Lessons Learned
- _____________________________________________________
- _____________________________________________________
- _____________________________________________________

### Challenges Faced
- _____________________________________________________
- _____________________________________________________
- _____________________________________________________

### Solutions Applied
- _____________________________________________________
- _____________________________________________________
- _____________________________________________________

---

## Sign-off

- **Developer**: _________________ Date: _______
- **QA Tester**: _________________ Date: _______
- **Product Owner**: _________________ Date: _______
- **Deployed to Production**: _________________ Date: _______

---

## Example: Exposure Report Migration

Here's an example of how to fill this out for the Exposure Report page:

### Page: Exposure Report

#### React Implementation
```tsx
// src/routes/exposure_report/index.tsx
export const Route = createFileRoute('/exposure_report/')({
  component: ExposureReport,
})

// src/features/exposure_report/index.tsx
export function ExposureReport() {
  // Component implementation
}
```

#### Django Model
```python
# models.py
exposure_report_beta_ui = models.BooleanField(
    default=False,
    help_text="Enable beta React UI for Exposure Report page"
)
```

#### Django View
```python
# views.py
@login_required
def exposure_report_view(request):
    is_beta_ui = get_user_beta_ui_preference(request.user, 'exposure_report')
    
    if is_beta_ui:
        return render(request, 'exposure/exposure_report_react.html', {
            'is_beta_ui': True,
        })
    else:
        return render(request, 'exposure/exposure_report.html', {
            'is_beta_ui': False,
        })
```

#### URLs
```python
# urls.py
path('exposure_report/', views.exposure_report_view, name='exposure_report'),
path('exposure_report/legacy/', views.exposure_report_legacy, name='exposure_report_legacy'),
```

#### Sidebar Update
```typescript
// src/components/layout/data/sidebar-data.ts
{
  title: 'Exposure Report',
  url: '/exposure_report',
  icon: ListTodo,
  // external: true,  ← REMOVE THIS
},
```

---

**Template Version**: 1.0
**Last Updated**: December 2025
