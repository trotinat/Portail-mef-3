# 📋 QUICK REFERENCE - Design System Implementation
## Copy-Paste Ready Code Snippets

---

## 1. SEMANTIC COLOR VARIABLES

Add to `app/globals.css` @layer base:

```css
:root {
  /* ACTION - Primary button, links */
  --action-light: #1e3a5f;
  --action-hover: #152a45;
  --action-active: #0f1a30;
  --action-muted: #2d4a70;

  /* SECONDARY - Alternative actions */
  --secondary-light: #4b7cb3;
  --secondary-hover: #3a6299;
  --secondary-active: #1e3a5f;
  --secondary-muted: #6b8fa3;

  /* STATUS COLORS - With semantic roles */
  --status-success-bg: #f0fdf4;
  --status-success-text: #15803d;
  --status-success-border: #86efac;
  --status-success-text-dark: #86efac;

  --status-warning-bg: #fffbeb;
  --status-warning-text: #92400e;
  --status-warning-border: #fcd34d;
  --status-warning-text-dark: #fcd34d;

  --status-error-bg: #fef2f2;
  --status-error-text: #991b1b;
  --status-error-border: #fca5a5;
  --status-error-text-dark: #fca5a5;

  --status-info-bg: #f0f9ff;
  --status-info-text: #0c4a6e;
  --status-info-border: #7dd3fc;
  --status-info-text-dark: #7dd3fc;

  /* TEXT - Hierarchy levels */
  --text-primary: #0f172a;
  --text-secondary: #64748b;
  --text-muted: #94a3b8;
  --text-invert: #ffffff;

  /* SURFACE - Elevation levels */
  --surface-subtle: #f8fafc;
  --surface-base: #ffffff;
  --surface-hover: #f1f5f9;
  --surface-active: #e2e8f0;
  --surface-elevated: #ffffff;
  --surface-overlay: rgba(255, 255, 255, 0.7);

  /* BORDER - Structure */
  --border-default: #e2e8f0;
  --border-subtle: #f1f5f9;
  --border-strong: #94a3b8;

  /* FOCUS - Accessibility */
  --focus-ring: #1e3a5f;
  --focus-ring-offset: 2px;

  /* SHADOWS - Elevation system */
  --shadow-none: 0 0 #0000;
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
}

/* DARK MODE */
@media (prefers-color-scheme: dark) {
  :root {
    --action-light: #4a7ab5;
    --action-hover: #3a6299;
    --action-active: #2a4a7f;
    --action-muted: #2d4a70;

    --secondary-light: #7ba3d0;
    --secondary-hover: #6b93c0;
    --secondary-active: #4a7ab5;

    --text-primary: #f1f5f9;
    --text-secondary: #cbd5e1;
    --text-muted: #94a3b8;
    --text-invert: #0f172a;

    --surface-subtle: #0f172a;
    --surface-base: #1e293b;
    --surface-hover: #334155;
    --surface-active: #475569;
    --surface-elevated: #0f172a;  /* Inverted for dark */
    --surface-overlay: rgba(30, 41, 59, 0.7);

    --border-default: #334155;
    --border-subtle: #1e293b;
    --border-strong: #64748b;

    --shadow-sm: 0 1px 2px 0 rgba(30, 41, 59, 0.2);
    --shadow-md: 0 4px 6px -1px rgba(30, 41, 59, 0.3), 0 2px 4px -2px rgba(30, 41, 59, 0.3);
    --shadow-lg: 0 10px 15px -3px rgba(30, 41, 59, 0.3), 0 4px 6px -4px rgba(30, 41, 59, 0.3);
  }
}
```

---

## 2. BUTTON PATTERNS

### Primary Button
```typescript
<button className="
  h-10 px-4
  text-sm font-semibold
  bg-[var(--action-light)] text-white
  rounded-lg
  transition-all duration-200
  hover:bg-[var(--action-hover)] hover:shadow-[var(--shadow-md)]
  active:bg-[var(--action-active)] active:scale-95
  disabled:opacity-50 disabled:cursor-not-allowed
  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--focus-ring)]
">
  Click Me
</button>
```

### Secondary Button
```typescript
<button className="
  h-10 px-4
  text-sm font-semibold
  bg-white dark:bg-slate-700
  text-[var(--action-light)]
  border-2 border-[var(--action-light)]
  rounded-lg
  transition-all duration-200
  hover:bg-[var(--action-light)] hover:text-white hover:shadow-[var(--shadow-md)]
  active:scale-95
  disabled:opacity-50 disabled:cursor-not-allowed
  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--focus-ring)]
">
  Secondary
</button>
```

### Ghost Button
```typescript
<button className="
  h-10 px-4
  text-sm font-semibold
  bg-transparent
  text-[var(--action-light)]
  border border-[var(--border-default)]
  rounded-lg
  transition-all duration-200
  hover:bg-[var(--surface-hover)] hover:border-[var(--action-light)]
  active:scale-95
  disabled:opacity-50 disabled:cursor-not-allowed
  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--focus-ring)]
">
  Ghost
</button>
```

---

## 3. CARD PATTERNS

### Base Card (Standard)
```typescript
<div className="
  p-6 sm:p-8
  bg-[var(--surface-base)]
  border border-[var(--border-default)]
  rounded-lg
  transition-shadow duration-200
  hover:shadow-[var(--shadow-md)]
">
  Content
</div>
```

### Elevated Card (Emphasized)
```typescript
<div className="
  p-6 sm:p-8
  bg-[var(--surface-base)]
  border border-[var(--border-default)]
  rounded-lg
  shadow-[var(--shadow-md)]
  transition-shadow duration-200
  hover:shadow-[var(--shadow-lg)]
">
  Content
</div>
```

### Interactive Card (Clickable)
```typescript
<div role="button" tabIndex={0} className="
  p-6 sm:p-8
  bg-[var(--surface-base)] dark:bg-slate-800
  border border-[var(--border-default)]
  rounded-lg
  cursor-pointer
  transition-all duration-200
  hover:border-[var(--action-light)] hover:shadow-[var(--shadow-lg)] hover:scale-[1.02]
  active:scale-[0.98]
  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--focus-ring)]
">
  Content
</div>
```

---

## 4. STATUS BADGES

### Success Badge
```typescript
<span className="
  inline-block px-3 py-1
  bg-[var(--status-success-bg)]
  text-[var(--status-success-text)]
  border border-[var(--status-success-border)]
  rounded-full
  text-xs font-semibold
">
  ✓ Success
</span>
```

### Warning Badge
```typescript
<span className="
  inline-block px-3 py-1
  bg-[var(--status-warning-bg)]
  text-[var(--status-warning-text)]
  border border-[var(--status-warning-border)]
  rounded-full
  text-xs font-semibold
">
  ⚠ Warning
</span>
```

### Error Badge
```typescript
<span className="
  inline-block px-3 py-1
  bg-[var(--status-error-bg)]
  text-[var(--status-error-text)]
  border border-[var(--status-error-border)]
  rounded-full
  text-xs font-semibold
">
  ✕ Error
</span>
```

### Info Badge
```typescript
<span className="
  inline-block px-3 py-1
  bg-[var(--status-info-bg)]
  text-[var(--status-info-text)]
  border border-[var(--status-info-border)]
  rounded-full
  text-xs font-semibold
">
  ℹ Info
</span>
```

---

## 5. FORM INPUTS

### Text Input
```typescript
<input
  type="text"
  placeholder="Enter text..."
  className="
    h-10 px-3 py-2
    w-full
    text-sm
    bg-[var(--surface-base)]
    border border-[var(--border-default)]
    text-[var(--text-primary)]
    placeholder:text-[var(--text-muted)]
    rounded-lg
    transition-all duration-200
    hover:border-[var(--border-strong)]
    focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:border-[var(--focus-ring)]
    disabled:opacity-50 disabled:bg-[var(--surface-subtle)] disabled:cursor-not-allowed
  "
/>
```

### Select Dropdown
```typescript
<select className="
  h-10 px-3 py-2
  w-full
  text-sm
  bg-[var(--surface-base)]
  border border-[var(--border-default)]
  text-[var(--text-primary)]
  rounded-lg
  transition-all duration-200
  hover:border-[var(--border-strong)]
  focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]
  disabled:opacity-50 disabled:cursor-not-allowed
">
  <option>Option 1</option>
  <option>Option 2</option>
</select>
```

---

## 6. TYPOGRAPHY HIERARCHY

### Headings
```typescript
// Page title
<h1 className="text-4xl font-bold leading-[1.2] md:text-5xl sm:text-3xl">
  Page Title
</h1>

// Section header
<h2 className="text-2xl font-bold leading-[1.3] md:text-3xl sm:text-xl">
  Section Title
</h2>

// Card title
<h3 className="text-xl font-semibold leading-[1.35] md:text-2xl sm:text-lg">
  Card Title
</h3>

// Subtitle
<h4 className="text-lg font-semibold leading-[1.4]">
  Subtitle
</h4>
```

### Text Levels
```typescript
// Primary text (body)
<p className="text-base text-[var(--text-primary)]">
  Main reading text
</p>

// Secondary text (muted)
<p className="text-sm text-[var(--text-secondary)]">
  Secondary information
</p>

// Metadata text (small)
<p className="text-xs text-[var(--text-muted)]">
  Metadata, labels, captions
</p>
```

---

## 7. FOCUS STATES (ACCESSIBILITY)

### Standard Focus Ring (All Interactive Elements)
```typescript
className="
  // ... other styles ...
  focus:outline-none
  focus:ring-2
  focus:ring-offset-2
  focus:ring-[var(--focus-ring)]
"
```

### Focus Visible (Visible Only on Keyboard)
```typescript
className="
  // ... other styles ...
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-offset-2
  focus-visible:ring-[var(--focus-ring)]
"
```

---

## 8. DARK MODE DETECTION

```typescript
// Check dark mode in component
const isDarkMode = typeof window !== 'undefined' 
  ? document.documentElement.classList.contains('dark')
  : false;

// or use hook (create if needed)
export function useDarkMode() {
  const [isDark, setIsDark] = React.useState(false);
  
  React.useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    
    return () => observer.disconnect();
  }, []);
  
  return isDark;
}
```

---

## 9. COMMON MISTAKES TO AVOID

❌ **DON'T** use hardcoded colors:
```typescript
className="bg-blue-600 text-blue-100"  // ✗ Not semantic
```

✅ **DO** use CSS variables:
```typescript
className="bg-[var(--action-light)] text-white"  // ✓ Semantic
```

---

❌ **DON'T** mix spacing units:
```typescript
className="p-4 sm:p-5 md:p-6"  // ✗ Inconsistent
```

✅ **DO** use consistent scale:
```typescript
className="p-4 sm:p-6 md:p-8"  // ✓ Consistent (8px, 24px, 32px)
```

---

❌ **DON'T** forget focus states:
```typescript
<button className="px-4 py-2 bg-blue-600 text-white">
  Click
</button>  // ✗ No keyboard accessibility
```

✅ **DO** include focus states:
```typescript
<button className="
  px-4 py-2 bg-[var(--action-light)] text-white
  focus:ring-2 focus:ring-offset-2 focus:ring-[var(--focus-ring)]
">
  Click
</button>  // ✓ Keyboard accessible
```

---

## 10. IMPORT DESIGN SYSTEM

```typescript
// In component files
import { 
  typographySystem, 
  semanticColors, 
  elevationSystem,
  componentSpecs,
  spacing
} from '@/lib/designSystem';

// Reference design tokens
const buttonHeight = componentSpecs.button.sizes.md.height;  // "40px"
const successBg = semanticColors.success.bg.light;  // "#f0fdf4"
const bodyFont = typographySystem.body;  // { fontSize: "16px", lineHeight: "24px", ... }
```

---

## CHECKLIST FOR EACH COMPONENT

Before committing, verify each component has:

- [ ] Semantic color variables (no hardcoded colors)
- [ ] Consistent spacing (multiples of 4px or design system scale)
- [ ] Focus states visible on keyboard navigation
- [ ] Hover states with transitions
- [ ] Disabled state styling
- [ ] Dark mode support via CSS variables
- [ ] Proper heading hierarchy (h1-h6, p, small)
- [ ] Text contrast ratio ≥ 4.5:1
- [ ] Touch target size ≥ 44px (buttons, interactive areas)

---

**Reference:** See `lib/designSystem.ts` for complete token definitions.
**Implementation Guide:** See `IMPLEMENTATION_CHECKLIST.md` for step-by-step updates.
