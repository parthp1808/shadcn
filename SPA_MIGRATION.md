# SPA Migration Guide: From Islands to Unified React App

This document outlines how to transition from individual **React Islands** to a unified **Single Page Application (SPA)** for your React-enabled pages, while still allowing legacy Django templates to serve the rest of the site.

---

## 1. When to Migrate?
- You have more than 3-4 React pages.
- You want "Instant" navigation (no page reloads) between React pages.
- You want shared state (like search filters or data caches) to persist across navigations.

---

## 2. Frontend Changes

### A. Refactor `vite.config.ts`
instead of multiple entries, collapse them into a single `index` or `main` entry.

```ts
// vite.config.ts
rollupOptions: {
  input: {
    app: path.resolve(__dirname, 'src/main.tsx'), // Single entry
  },
}
```

### B. Re-enable TanStack Router
1. Re-install/Un-comment the TanStack Router plugin in `vite.config.ts`.
2. Re-create your route tree in `src/routes/`.
3. Update `src/main.tsx` to use the `RouterProvider`.

### C. Update the `Link` Wrapper
In `src/components/link.tsx`, toggle the `useStandardLink` logic to prefer `RouterLink` when `isReact` is true.

```tsx
// src/components/link.tsx
export function Link({ href, isReact, ...props }) {
  // If navigating to a React page while already in the React SPA
  if (isReact) {
    return <RouterLink to={href} {...props} />
  }
  
  // Only use <a> for legacy Django pages
  return <a href={href} {...props} />
}
```

---

## 3. Django Changes (The "Hybrid Catch-all")

To support a React SPA within Django, you need Django to serve the same template for **multiple** URLs so that the React Router can take over.

### A. Update `urls.py`
Use a prefix (e.g., `/app/`) or a specific list of routes that point to the same view.

```python
# urls.py
urlpatterns = [
    # Legacy Pages
    path('exposure_report/', views.legacy_exposure_view),
    
    # Unified React SPA (Catch-all for React pages)
    re_path(r'^app/.*$', views.react_app_view), 
]
```

### B. Update the View
The view simply serves the main bundle.

```python
def react_app_view(request):
    return render(request, 'frontend/react_app.html')
```

---

## 4. Resulting Architecture
- **Legacy Pages**: Still perform full reloads and use Django templates.
- **React SPA**: Navigating between `/app/dashboard` and `/app/trades_report` is now instantaneous with no page reload.
- **Crossing over**: Highlighting the "Exposure Report" (Legacy) from the React Sidebar will still perform a regular `<a>` navigation, as intended.
