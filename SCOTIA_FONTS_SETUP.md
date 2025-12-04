# Scotiabank Custom Fonts Setup Guide

This guide explains how to use Scotiabank custom fonts in the React UI.

## 📁 Font Files Location

Place your Scotiabank font files in your Django project's static fonts directory:

```
django_project/
└── static/
    └── fonts/
        ├── scotia_rg.ttf        # Scotia Regular
        ├── scotia_lt.ttf        # Scotia Light
        ├── scotia_bd.ttf        # Scotia Bold
        ├── scotia_it.ttf        # Scotia Italic
        ├── scotia_ltit.ttf      # Scotia Light Italic
        ├── scotia_bdit.ttf      # Scotia Bold Italic
        └── scotia_headline.ttf  # Scotia Headline
```

## 🚀 Setup Steps

### 1. Place Font Files

Copy all Scotiabank font files to the Django static fonts directory:

```bash
# From your project root
mkdir -p django_project/static/fonts/
cp scotia_rg.ttf scotia_lt.ttf scotia_bd.ttf scotia_it.ttf \
   scotia_ltit.ttf scotia_bdit.ttf scotia_headline.ttf \
   django_project/static/fonts/
```

### 2. Uncomment Font Definitions

After placing the font files, uncomment the font imports:

#### In `src/styles/index.css`:
```css
@import 'tailwindcss';
@import 'tw-animate-css';
@import './theme.css';

/* Scotiabank Custom Fonts - Uncomment this line: */
@import './scotia-fonts.css';  /* ← UNCOMMENT THIS */
```

#### In `src/styles/scotia-fonts.css`:

Uncomment all the `@font-face` rules:

```css
/* Remove the comment markers from all font-face definitions */
@font-face {
  font-family: 'Scotia';
  src: url('/static/fonts/scotia_bd.ttf') format('truetype');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

/* ... and all other font-face rules */
```

### 3. Update Theme Variables

In `src/styles/theme.css`, uncomment the Scotia font variables:

```css
@theme inline {
  --font-inter: 'Inter', 'sans-serif';
  --font-manrope: 'Manrope', 'sans-serif';
  
  /* Uncomment these lines: */
  --font-scotia: 'Scotia', 'Arial', 'sans-serif';
  --font-scotia-headline: 'Scotia Headline', 'Arial', 'sans-serif';

  /* ... rest of the theme */
}
```

### 4. Configure Tailwind (Optional)

If you want to use the Scotia fonts as the default throughout the app, update `tailwind.config.ts`:

```typescript
export default {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Scotia', 'Inter', 'system-ui', 'sans-serif'],
        headline: ['Scotia Headline', 'Scotia', 'Inter', 'sans-serif'],
      },
    },
  },
}
```

### 5. Rebuild and Deploy

```bash
pnpm build
# Django will collect static files including fonts
python manage.py collectstatic
```

## 🎨 Usage in Components

### Using Tailwind Classes

```tsx
// Default text (if you set Scotia as default font)
<p>This text uses Scotia font</p>

// Explicitly use Scotia
<p className="font-sans">This text uses Scotia font</p>

// Use Scotia Headline
<h1 className="font-headline">Scotiabank Heading</h1>

// Bold text
<p className="font-bold">This uses Scotia Bold</p>

// Italic text
<p className="italic">This uses Scotia Italic</p>

// Bold Italic
<p className="font-bold italic">This uses Scotia Bold Italic</p>
```

### Using CSS Directly

```tsx
// Inline styles
<h1 style={{ fontFamily: 'Scotia Headline, Scotia, sans-serif' }}>
  Heading
</h1>

// CSS module
.heading {
  font-family: var(--font-scotia-headline);
}

.body {
  font-family: var(--font-scotia);
}
## 📋 Checklist

- [ ] Copy font files to `django_project/static/fonts/`
- [ ] Verify font files:
  - [ ] `scotia_rg.ttf` (Regular - 400)
  - [ ] `scotia_lt.ttf` (Light - 300)
  - [ ] `scotia_bd.ttf` (Bold - 700)
  - [ ] `scotia_it.ttf` (Italic - 400)
  - [ ] `scotia_ltit.ttf` (Light Italic - 300)
  - [ ] `scotia_bdit.ttf` (Bold Italic - 700)
  - [ ] `scotia_headline.ttf` (Headline - 700)
- [ ] Uncomment `@import './scotia-fonts.css';` in `src/styles/index.css`
- [ ] Uncomment all `@font-face` rules in `src/styles/scotia-fonts.css`
- [ ] Uncomment font variables in `src/styles/theme.css`
- [ ] (Optional) Update `tailwind.config.ts` with Scotia fonts
- [ ] Run `pnpm build`
- [ ] Run `python manage.py collectstatic`
- [ ] Clear browser cache and test
- [ ] Run `python manage.py collectstatic`
- [ ] Clear browser cache and test

## 🧪 Testing Fonts

### 1. Check if fonts loaded

Open browser DevTools → Network tab → Filter by "Font":
- You should see `scotia_bd.ttf`, `scotia_headline.ttf`, etc. loading
- Status should be `200 OK`

### 2. Inspect element

Right-click any text → Inspect → Computed tab:
- Look for `font-family`
### 3. Font weight and style

Check that different weights and styles work:
```tsx
<div className="space-y-2">
  <p className="font-light">Light (300)</p>
  <p className="font-normal">Regular (400)</p>
  <p className="font-bold">Bold (700)</p>
  <p className="italic">Italic</p>
  <p className="font-light italic">Light Italic</p>
  <p className="font-bold italic">Bold Italic</p>
  <h1 className="font-headline">Headline</h1>
</div>
```p className="font-bold italic">Bold Italic</p>
</div>
```

## 🐛 Troubleshooting

### Fonts not loading (404 error)

**Check:**
1. Font files are in `django_project/static/fonts/`
2. File names match exactly (case-sensitive on Linux)
3. `collectstatic` has been run
4. URL path in `@font-face` is correct: `/static/fonts/scotia_bd.ttf`

**Solution:**
```bash
# Verify files exist
ls -la django_project/static/fonts/

# Re-collect static files
python manage.py collectstatic --clear --noinput

# Check Django logs for 404 errors
```

### Fonts load but not displaying

**Check:**
1. `@font-face` rules are uncommented
2. `@import './scotia-fonts.css';` is uncommented in index.css
3. Font family name matches in CSS and Tailwind config
4. Clear browser cache (Cmd+Shift+R / Ctrl+Shift+R)

**Solution:**
```bash
# Rebuild with fresh cache
rm -rf node_modules/.vite
pnpm build
```

### Only some weights/styles work

**Check:**
1. All font files are present
2. All `@font-face` rules are uncommented
3. Font weight and style values match the font file

**Solution:**
- Verify each font file opens correctly
- Check file permissions (should be readable)
- Ensure correct font-weight and font-style in `@font-face`

### Fallback fonts showing instead

**Reason:** Font loading failed, fallback to Arial or system fonts

**Solution:**
1. Open DevTools → Console, look for font loading errors
2. Check Network tab for failed font requests
## 📊 Font Variants Available

| Font File | Weight | Style | CSS Class |
|-----------|--------|-------|-----------|
| `scotia_lt.ttf` | 300 | normal | `font-light` |
| `scotia_rg.ttf` | 400 | normal | `font-normal` |
| `scotia_bd.ttf` | 700 | normal | `font-bold` |
| `scotia_ltit.ttf` | 300 | italic | `font-light italic` |
| `scotia_it.ttf` | 400 | italic | `italic` |
| `scotia_bdit.ttf` | 700 | italic | `font-bold italic` |
| `scotia_headline.ttf` | 700 | normal | `font-headline` |
| `scotia_it.ttf` | 400 | italic | `italic` |
| `scotia_bdit.ttf` | 700 | italic | `font-bold italic` |
| `scotia_headline.ttf` | 700 | normal | `font-headline` |

## 🎯 Best Practices

1. **Always provide fallbacks**: 
   ```css
   font-family: 'Scotia', 'Arial', 'sans-serif';
   ```

2. **Use font-display: swap**:
   - Prevents invisible text during loading
   - Shows fallback font immediately
   - Swaps to custom font when loaded

3. **Optimize font loading**:
   - Only include weights/styles you actually use
   - Consider using `font-display: optional` for better performance
   - Preload critical fonts in HTML if needed

4. **Test on different devices**:
   - Desktop browsers
   - Mobile devices
   - Different operating systems

## 🔄 Reverting to Default Fonts

If you need to revert to the default Inter/Manrope fonts:

1. Comment out `@import './scotia-fonts.css';` in `src/styles/index.css`
2. Comment out Scotia font variables in `src/styles/theme.css`
3. Remove Scotia fonts from `tailwind.config.ts` (if added)
4. Rebuild: `pnpm build`

No need to remove the font files from Django static directory.

---

## 📞 Questions?

If fonts aren't working:
1. Check this guide's troubleshooting section
2. Verify all checklist items completed
3. Check browser DevTools Console and Network tabs
4. Ensure Django collectstatic ran successfully
