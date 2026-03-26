# Design System — Monorepo

A production-ready design system published to Nexus and consumed by all UI projects via the DevKit scaffold.

---

## Architecture

```
┌─────────────────────┐     publish      ┌─────────────────┐
│  packages/ui        │ ──────────────▶  │  Nexus Repo     │
│  (@yourorg/ui)      │                  │  npm-hosted     │
│                     │                  └────────┬────────┘
│  • Components       │                           │ npm install
│  • Compositions     │                           ▼
│  • Tokens           │            ┌──────────────────────────┐
│  • Types/utils      │            │  devkit /                │
└─────────────────────┘            │  Client Projects         │
                                   │  (Next.js + @yourorg/ui) │
┌─────────────────────┐            └──────────────────────────┘
│  apps/storybook     │
│  (visual docs)      │
└─────────────────────┘
```

---

## Packages

| Package | Description | Published |
|---|---|---|
| `packages/ui` | Component library | ✅ Nexus |
| `apps/storybook` | Visual docs | ❌ Internal |
| `devkit` | Next.js starter scaffold | ❌ Git template |

---

## Getting started

### 1. Install dependencies
```bash
npm install
```

### 2. Build the design system
```bash
npm run build
```

### 3. Run Storybook
```bash
npm run storybook
```

---

## Publishing to Nexus

```bash
# 1. Bump version
cd packages/ui
npm version patch  # or minor / major

# 2. Build
npm run build

# 3. Publish (requires NEXUS_NPM_TOKEN env var)
npm publish
```

---

## Using the DevKit

The `devkit/` folder is a ready-to-use Next.js scaffold. To start a new project:

```bash
# Copy it (or use it as a GitHub template)
cp -r devkit my-new-project
cd my-new-project

# Point .npmrc to your Nexus instance (edit the URL)
# Then install
npm install

# Start dev server
npm run dev
```

The `devkit/.npmrc` file scopes `@yourorg/*` packages to your Nexus instance.
Everything else falls through to the public registry.

---

## Design Tokens

All visual values live in `packages/ui/src/tokens/tokens.css` as CSS custom properties.

```css
/* Import once at your app root */
import '@yourorg/ui/tokens';

/* Dark mode — set on the html element */
<html data-theme="dark">
```

---

## testId Convention

Every component exposes a `testId` prop for Cypress / Playwright E2E testing.
Child elements are namespaced automatically:

```tsx
<Modal testId="confirm-modal" ... />

// DOM renders:
// data-testid="confirm-modal"          → root
// data-testid="confirm-modal__title"   → title
// data-testid="confirm-modal__body"    → body
// data-testid="confirm-modal__footer"  → footer
// data-testid="confirm-modal__close"   → close button
```

```ts
// Playwright
await page.getByTestId('confirm-modal__close').click();
```

---

## Component Checklist

### Primitives
- [x] Button (5 variants, 3 sizes, loading, icons)
- [x] Heading (decoupled level / visual size)
- [x] Badge (6 variants, dot)
- [x] Input + Textarea (states, adornments)
- [x] Checkbox + Radio + RadioGroup
- [x] Toggle / Switch
- [x] Select (single, multi, searchable, clearable, grouped)
- [x] FileUploader (drag-and-drop + fallback, multi-file)
- [x] Avatar (image + initials fallback, status dot)
- [x] Tabs (line, pill, enclosed variants)
- [x] Breadcrumbs
- [x] Pagination
- [x] Stepper (horizontal/vertical, numbered/dot)
- [x] EmptyState + EmptyStateIcons
- [x] Skeleton + Spinner + Progress

### Overlays
- [x] Modal (5 sizes, Radix Dialog, Framer Motion)
- [x] Drawer / Sheet / SlideOver (4 sides)
- [x] Toast / Snackbar (context-based, 5 variants)
- [x] Tooltip (Radix)
- [x] Popover (Radix)

### Compositions
- [x] Card (4 variants, interactive, media/header/footer slots)
- [x] HeroSection (animated stagger, eyebrow/title/subtitle/actions)
- [x] FormLayout + FormRow + FormSection + FormActions

### System
- [x] Design tokens (colors, spacing, type, shadows, motion, z-index)
- [x] Dark mode via `data-theme="dark"`
- [x] `prefers-reduced-motion` support
- [x] Full ARIA / accessibility (Radix primitives)
- [x] Namespaced `data-testid` on every DOM element
- [x] Storybook 8 with autodocs + a11y + themes addon
- [x] tsup build → ESM + CJS + .d.ts
- [x] Nexus publish config
- [x] DevKit Next.js scaffold
- [x] Playwright example tests
