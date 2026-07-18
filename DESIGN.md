# Mini Drive Design System

A professional, elegant design system for a modern cloud storage application - AstraVault. Built with precision, accessibility, and user experience in mind.

---

## 🎨 Design Philosophy

**Mini Drive** embodies three core design principles:

1. **Clarity**: Information should be immediately comprehensible with minimal cognitive load
2. **Efficiency**: Actions should be intuitive and require minimal interactions
3. **Elegance**: Visual refinement without unnecessary ornamentation; form follows function

---

## 📊 Color Palette

### Primary Colors

| Color | Value | Use Case |
|-------|-------|----------|
| **Primary Blue** | `#0066FF` | CTAs, Links, Active states |
| **Success Green** | `#10B981` | Confirmations, Success states |
| **Warning Amber** | `#F59E0B` | Warnings, Alerts, Caution |
| **Error Red** | `#EF4444` | Errors, Destructive actions |
| **Neutral Slate** | `#64748B` | Secondary text, Disabled states |

### Neutral Colors

#### Light Mode
| Color | Value | Use Case |
|-------|-------|----------|
| **Background** | `#FFFFFF` | Primary background |
| **Surface** | `#F8FAFC` | Secondary surfaces, Cards |
| **Border** | `#E2E8F0` | Dividers, Borders |
| **Text Primary** | `#0F172A` | Body text, Headings |
| **Text Secondary** | `#475569` | Helper text, Metadata |
| **Text Tertiary** | `#94A3B8` | Placeholder, Disabled text |

#### Dark Mode
| Color | Value | Use Case |
|-------|-------|----------|
| **Background** | `#0F172A` | Primary background |
| **Surface** | `#1E293B` | Secondary surfaces, Cards |
| **Border** | `#334155` | Dividers, Borders |
| **Text Primary** | `#F8FAFC` | Body text, Headings |
| **Text Secondary** | `#CBD5E1` | Helper text, Metadata |
| **Text Tertiary** | `#64748B` | Placeholder, Disabled text |

### Semantic Colors

- **Hover**: Lighten primary by 10% (Light mode) / Darken by 10% (Dark mode)
- **Disabled**: 40% opacity applied to any color
- **Overlay**: `rgba(0, 0, 0, 0.5)` (Light) / `rgba(255, 255, 255, 0.1)` (Dark)

---

## 🔤 Typography

### Font Stack
- **Primary Font**: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`
- **Fallback**: Arial, sans-serif

### Type Scale

| Level | Size | Weight | Line Height | Letter Spacing | Use Case |
|-------|------|--------|-------------|----------------|----------|
| **H1** | 32px | 700 | 40px | -0.02em | Page titles, Hero sections |
| **H2** | 24px | 700 | 32px | -0.01em | Section headers |
| **H3** | 20px | 600 | 28px | -0.01em | Subsection headers |
| **H4** | 16px | 600 | 24px | 0em | Card titles, Button labels |
| **Body Large** | 16px | 400 | 24px | 0em | Primary body text |
| **Body** | 14px | 400 | 22px | 0em | Standard text |
| **Body Small** | 12px | 400 | 18px | 0em | Captions, Helper text |
| **Label** | 12px | 600 | 16px | 0.05em | Tags, Badges, Labels |
| **Caption** | 11px | 400 | 16px | 0.025em | Timestamps, Metadata |

### Font Weights
- **400**: Regular (body text)
- **500**: Medium (emphasis)
- **600**: Semibold (headers, CTAs)
- **700**: Bold (strong emphasis)

---

## 📏 Spacing System

All spacing follows an 8px base unit system for consistency:

| Token | Value | Use Case |
|-------|-------|----------|
| **xs** | 4px | Micro interactions, icon gaps |
| **sm** | 8px | Compact spacing, inline gaps |
| **md** | 16px | Default padding, margins |
| **lg** | 24px | Section spacing |
| **xl** | 32px | Large section spacing |
| **2xl** | 48px | Extra large spacing, hero padding |
| **3xl** | 64px | Page-level spacing |

---

## 🎯 Corner Radius

Radii create visual hierarchy and softness:

| Token | Value | Use Case |
|-------|-------|----------|
| **None** | 0px | Sharp edges (rare) |
| **sm** | 4px | Tight corners (input focus) |
| **md** | 8px | Standard corners (cards, inputs) |
| **lg** | 12px | Loose corners (large cards) |
| **full** | 9999px | Pills, badges, buttons |

---

## 🪟 Component Design Guidelines

### Buttons

**Primary Button**
- Background: Primary Blue (`#0066FF`)
- Text: White (`#FFFFFF`)
- Padding: 10px 16px (sm), 12px 20px (md)
- Corner Radius: `full`
- Font Weight: 600
- Hover: Darken 10%
- Active: Darken 20%
- Disabled: 40% opacity, cursor not-allowed

**Secondary Button**
- Background: Surface color
- Border: 1px solid Border color
- Text: Text Primary
- Padding: 10px 16px (sm), 12px 20px (md)
- Corner Radius: `md`
- Hover: Background lighten 5%
- Active: Background lighten 10%

**Tertiary Button**
- Background: Transparent
- Text: Primary Blue
- Padding: 10px 16px (sm), 12px 20px (md)
- Hover: Background lighten 20%
- Active: Text darken 10%

**Icon Button**
- Size: 32px × 32px (sm), 40px × 40px (md)
- Corner Radius: `md`
- Hover Background: Surface color
- Icon Size: 16px (sm), 20px (md)

### Input Fields

- **Height**: 40px (default), 36px (small)
- **Padding**: 8px 12px
- **Border**: 1px solid Border color
- **Border Radius**: `md`
- **Focus State**: 2px solid Primary Blue, shadow outline
- **Background**: Background color (Light) / Surface color (Dark)
- **Placeholder Color**: Text Tertiary
- **Font Size**: 14px (Body)
- **Line Height**: 22px

### Cards

- **Padding**: 16px (compact), 24px (standard)
- **Border Radius**: `lg`
- **Background**: Surface color
- **Border**: Optional 1px Border color
- **Shadow**: 0 1px 3px rgba(0, 0, 0, 0.1) (Light) / 0 1px 3px rgba(0, 0, 0, 0.3) (Dark)
- **Hover Shadow**: 0 4px 12px rgba(0, 0, 0, 0.15) (interactive cards)

### Badges & Tags

- **Padding**: 4px 8px
- **Border Radius**: `full`
- **Font Size**: Label (12px)
- **Font Weight**: 600
- **Variants**: 
  - Success: Green background, white text
  - Warning: Amber background, dark text
  - Error: Red background, white text
  - Info: Blue background, white text
  - Neutral: Surface background, primary text

### Modals & Dialogs

- **Overlay**: `rgba(0, 0, 0, 0.5)` (Light), `rgba(0, 0, 0, 0.7)` (Dark)
- **Modal Background**: Background color
- **Modal Shadow**: 0 20px 25px rgba(0, 0, 0, 0.15)
- **Padding**: 24px (header), 16px (body), 16px (footer)
- **Border Radius**: `lg`
- **Max Width**: 512px (sm), 640px (md), 768px (lg)
- **Close Button**: Top-right corner, Icon Button style

### File List Items

- **Height**: 56px (standard)
- **Padding**: 12px 16px
- **Border Radius**: `md`
- **Hover**: Surface background lighten 5%
- **Selected**: Primary Blue background (10% opacity) + Border left 3px solid Primary Blue
- **Drag State**: 2px dashed Primary Blue border
- **Font**: Body (14px) for filename, Body Small (12px) for metadata

### Upload Area

- **Border**: 2px dashed Border color
- **Border Radius**: `lg`
- **Background**: Surface color (Light) / darker surface (Dark)
- **Padding**: 32px
- **Text Alignment**: Center
- **Hover Border**: 2px dashed Primary Blue
- **Drag-over**: Background lighten 10%, border 2px dashed Primary Blue

---

## 🏗️ Layout Patterns

### Page Layout

```
┌─────────────────────────────┐
│       Header/Navigation     │ Height: 64px
├─────────────────────────────┤
│                             │
│  ┌──────────────────────┐   │
│  │   Main Content       │   │ Padding: 24px/32px
│  │                      │   │ Max Width: 1200px
│  └──────────────────────┘   │
│                             │
└─────────────────────────────┘
```

### Sidebar Navigation (Optional)

- **Width**: 240px (collapsible to 60px)
- **Background**: Surface color (subtle contrast)
- **Item Padding**: 8px 12px
- **Active State**: Accent color background, text primary
- **Hover State**: Lighten 5%
- **Icons**: 20px × 20px
- **Font**: Body Small (14px)

### Responsive Breakpoints

- **Mobile**: 0px - 639px (full-width, single column)
- **Tablet**: 640px - 1023px (2-column layout possible)
- **Desktop**: 1024px+ (multi-column, sidebar)
- **Wide**: 1280px+ (full-featured layout)

---

## ⌛ Motion & Transitions

### Duration Standards

| Type | Duration | Use Case |
|------|----------|----------|
| **Quick** | 150ms | Hover states, small interactions |
| **Normal** | 300ms | State changes, slides |
| **Slow** | 500ms | Important transitions, modals |

### Easing Functions

- **Enter**: `cubic-bezier(0.4, 0, 0.2, 1)` (ease-out)
- **Exit**: `cubic-bezier(0.4, 0, 0.6, 1)` (ease-in-out)
- **Bounce**: `cubic-bezier(0.68, -0.55, 0.265, 1.55)` (spring effect)

### Transitions

- **Opacity**: 150ms ease-out
- **Position**: 300ms ease-in-out
- **Scale**: 150ms ease-out
- **Color**: 150ms ease-out
- **Background**: 300ms ease-in-out

---

## 👁️ Iconography

### Icon System

- **Size Variants**: 16px (sm), 20px (md), 24px (lg), 32px (xl)
- **Stroke Width**: 1.5px (standard), 2px (bold)
- **Style**: Consistent, minimal, geometric
- **Padding**: 4px (sm), 8px (md) when used standalone
- **Color**: Inherit text color or explicit semantic color

### Common Icons

- **File**: Document sheet icon
- **Folder**: Open folder icon
- **Upload**: Arrow pointing upward
- **Download**: Arrow pointing downward
- **Share**: Connected nodes
- **Settings**: Gear icon
- **User**: Person silhouette
- **Search**: Magnifying glass
- **Close**: X mark
- **Menu**: Three horizontal lines
- **More**: Three dots (vertical or horizontal)

---

## 🔄 Dark Mode Implementation

### Strategy

1. Use `prefers-color-scheme` media query as primary detection
2. Fallback to class-based toggle (`.dark` class on root)
3. Persist user preference to localStorage

### Color Remapping

Dark mode uses inverted luminance while maintaining hue:

```
Light Mode Color    →    Dark Mode Color
#FFFFFF (White)    →    #0F172A (Almost Black)
#F8FAFC (Light)    →    #1E293B (Dark)
#0F172A (Dark)     →    #F8FAFC (Light)
```

### Component Considerations

- **Text**: Reduce opacity for secondary/tertiary text in dark mode
- **Borders**: Increase opacity of divider colors in dark mode
- **Shadows**: Increase shadow opacity for depth in dark mode
- **Images**: Add slight invert filter or adjust contrast for images with white backgrounds

---

## ♿ Accessibility Guidelines

### Color Contrast

- **WCAG AA**: Minimum 4.5:1 for text, 3:1 for interactive elements
- **WCAG AAA**: Minimum 7:1 for text, 4.5:1 for interactive elements

All color combinations in this system meet WCAG AA standards.

### Focus States

- **Focus Indicator**: 2px solid outline, 4px offset
- **Outline Color**: Primary Blue on light backgrounds, lighter blue on dark backgrounds
- **Visible on all interactive elements**: Buttons, inputs, links, tabs

### Touch Targets

- **Minimum size**: 44px × 44px for mobile
- **Minimum size**: 40px × 40px for desktop
- **Padding**: At least 8px between touch targets

### Semantic HTML

- Use `<button>` for interactive elements, not `<div>`
- Use `<a>` for navigation links
- Use proper heading hierarchy (H1 → H2 → H3)
- Use `<label>` with input fields
- Use `aria-label` for icon-only buttons

### Motion

- Provide `prefers-reduced-motion` support
- Allow users to disable animations globally
- Keep animations under 500ms for important transitions

---

## 📦 Component Specifications

### Navigation Header

**Height**: 64px
**Padding**: 12px 24px
**Items**: Logo (left), Search (center), User Menu (right)
**Spacing**: 16px between groups
**Shadow**: Subtle bottom shadow (0 1px 3px rgba(0, 0, 0, 0.1))
**Sticky**: Top of viewport on scroll

### File/Folder Browser

**List Item Height**: 56px
**Padding**: 12px 16px
**Grid View**: Minimum 120px × 120px items, 16px gap
**List View**: Full width with 56px height rows
**Columns**: Name (flex), Size (120px), Modified (140px), Actions (80px)
**Hover**: Light background, reveal actions menu

### Upload Dropzone

**Minimum Height**: 160px
**Border**: 2px dashed border
**Active State**: Bold blue border, blue background (10% opacity)
**Text**: Body Large (16px), centered
**Icon**: 48px × 48px, Primary Blue
**Support Text**: Body Small (12px), Text Secondary

### Context Menu

**Width**: 160px - 200px
**Item Height**: 36px
**Padding**: 8px 0
**Separator**: 1px Border color, 4px margin V
**Hover**: Surface background lighten 5%
**Destructive Item**: Red text, red hover background
**Icons**: 16px, left-aligned, 8px margin-right

---

## 🎬 Interaction Patterns

### Loading States

- **Skeleton Screens**: Animated gradient pulse on surface color
- **Spinners**: Animated circular progress, 24px default size
- **Duration**: 300ms animation cycle
- **Color**: Primary Blue

### Empty States

- **Icon Size**: 64px × 64px
- **Icon Color**: Text Tertiary
- **Heading**: H3 (20px), Text Primary
- **Description**: Body (14px), Text Secondary
- **CTA**: Primary button below description
- **Padding**: 32px/48px

### Success/Error States

- **Banner Height**: 48px
- **Padding**: 12px 16px
- **Icon**: 20px × 20px, left-aligned
- **Text**: Body (14px)
- **Close Button**: Icon button, right-aligned
- **Auto-dismiss**: 5 seconds for non-critical messages

### Confirmation Dialogs

- **Title**: H3 (20px)
- **Description**: Body (14px)
- **Actions**: Primary + Secondary buttons, right-aligned
- **Spacing**: 16px between buttons
- **Focus**: Primary button on open
- **Keyboard**: Enter confirms, Escape cancels

---

## 🎨 Theming Variables (Tailwind Config)

```javascript
{
  colors: {
    primary: '#0066FF',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    neutral: '#64748B',
    background: '#FFFFFF',
    surface: '#F8FAFC',
    border: '#E2E8F0',
    text: {
      primary: '#0F172A',
      secondary: '#475569',
      tertiary: '#94A3B8',
    }
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    full: '9999px',
  },
  fontSize: {
    h1: ['32px', { lineHeight: '40px', fontWeight: '700' }],
    h2: ['24px', { lineHeight: '32px', fontWeight: '700' }],
    h3: ['20px', { lineHeight: '28px', fontWeight: '600' }],
    h4: ['16px', { lineHeight: '24px', fontWeight: '600' }],
    'body-lg': ['16px', { lineHeight: '24px', fontWeight: '400' }],
    body: ['14px', { lineHeight: '22px', fontWeight: '400' }],
    'body-sm': ['12px', { lineHeight: '18px', fontWeight: '400' }],
    label: ['12px', { lineHeight: '16px', fontWeight: '600' }],
    caption: ['11px', { lineHeight: '16px', fontWeight: '400' }],
  }
}
```

---

## 📱 Responsive Design Principles

1. **Mobile-First**: Design for mobile first, enhance for larger screens
2. **Flexible Layouts**: Use flexbox/grid for adaptable layouts
3. **Readable Text**: Maintain 16px minimum font size on mobile
4. **Touch-Friendly**: 44px minimum touch targets on mobile
5. **Readable Lines**: Max 65-75 characters per line for optimal reading
6. **Breakpoint-Driven**: Use defined breakpoints consistently

### Screen Size Adjustments

| Breakpoint | Max Width | Grid Cols | Padding |
|------------|-----------|-----------|---------|
| Mobile    | 639px    | 1         | 16px    |
| Tablet    | 1023px   | 2         | 20px    |
| Desktop   | 1279px   | 3         | 24px    |
| Wide      | ∞        | 4+        | 32px    |

---

## 🚀 Implementation Notes

1. **CSS-in-JS**: Use Tailwind CSS with custom theme configuration
2. **Component Library**: Consider Headless UI for unstyled components
3. **Icon Library**: Use a consistent icon set (e.g., Feather Icons, Heroicons)
4. **Animations**: Use CSS transitions and Framer Motion for complex animations
5. **Testing**: Test all components in light and dark modes
6. **Browser Support**: Support latest 2 versions of major browsers

---

## 📊 Design System Maintenance

- Review design tokens quarterly
- Update based on user feedback and analytics
- Document all deviations from this system
- Version control design changes
- Communicate updates to development team

---

**Last Updated**: 2026-07-15  
**Version**: 1.0.0  
**Maintained By**: Design System Team
