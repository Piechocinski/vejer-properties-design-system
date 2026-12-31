# Vejer Properties — Design System

Open `design-system.html` from the same directory as `index.html`, `for-sale.html`, `for-rent.html`, `properties.html`, `property.html`, `property-box.html`, `property-overlay.html` and `contact.html`. The baseline desktop target is 1440 px, with responsive breakpoints for tablet (`<= 1024px`) and mobile (`<= 760px`), and zero build step. A local HTTP server is recommended for testing clipboard access, video playback and browser behavior.

## Architecture

- `css/tokens.css`: authoritative values for palette, type, spacing, layout, shape and motion.
- `css/base.css`: reset, typography helpers, containers, responsive spacing scale, focus and reduced motion.
- `css/components.css`: shared BEM components used across all prototype views.
- `css/pages.css`: page compositions (Homepage, Properties Grid, Single Property, Contact) and `.ds-*` catalogue layout.
- `js/properties-data.js`: prototype property dataset mirroring the Stage 2 WordPress `property` CPT model.
- `js/main.js`: vanilla JS interactions bound exclusively via `data-*` attributes (dynamic Hero search price options & routing, fixed-status filtering with guest capacity and collapsible mobile panel, infinite scroll, dynamic property detail hydration with mobile full-viewport Hero and 3-photo desktop gallery, slim fullscreen lightbox with full-bleed vertical video and tap-to-zoom landscape panning, mobile menu drawer and accessibility announcements). Language switching (`ES / EN`) and form submissions remain prototype-only in Stage 1.

## Components

| Group | Reusable classes |
| --- | --- |
| Brand and navigation | `.logo`, `.site-header`, `.site-header__drawer`, `.lang-switch`, `.breadcrumb` |
| Actions and status | `.btn`, `.text-link`, `.icon-btn`, `.pill-link`, `.badge`, `.badge--reserved`, `.badge--reduced`, `.property-tag`, `.back-to-top` |
| Forms and filtering | `.field`, `.toggle`, `.search-bar`, `.filter-toggle`, `.filter-panel`, `.listing-toolbar`, `.filter-reset` |
| Listings and detail | `.card-category`, `.card-property`, `.property-crumb-bar`, `.property-bento`, `.property-gallery--overlay`, `.property-mobile-hero`, `.property-mobile-meta`, `.property-gallery`, `.spec-list`, `.legal-note`, `.enquiry-card` |
| Overlays and editorial | `.modal`, `.modal--lightbox`, `.lightbox__fixed-btn`, `.card-testimonial`, `.site-footer`, `.site-footer--compact` |

Use the shared `#logo-mark` and 13 functional `#i-*` symbols in each standalone HTML document. Give icon-only controls an accessible name, provide visible keyboard focus, and keep form controls associated with their labels. The color catalogue reads HEX values from the actual CSS tokens.

## Responsive behavior

Breakpoints are defined against content:
- **Desktop (`> 1180px`):** 1280 px container, 80 px gutters, 3-column property grid, full desktop navigation and sticky Design System sidebar TOC.
- **Tablet (`<= 1024px`):** 40 px gutters, collapsible mobile navigation drawer (`.site-header__toggle`), 2-column property grid, stacked property detail sidebar, and in-flow Design System TOC.
- **Mobile (`<= 760px`):** 20 px gutters, 1-column property and form grids, fluid testimonial cards and full-width touch targets.

## Token reference

From the project directory, run `./scripts/sync-tokens.ps1` after editing documented tokens. Run `./scripts/sync-tokens.ps1 -Check` to verify that this table is current.

<!-- tokens:start -->
| Token | Value | Purpose |
| --- | --- | --- |
| `--color-pure-white` | `#FFFFFF` | Page canvas, scrolled header, For Sale badge |
| `--color-soft-alabaster` | `#FDFBF9` | Subtle elevation step off pure white |
| `--color-light-linen` | `#FCF8F5` | Warm neutral transitional ground |
| `--color-warm-ivory` | `#FAF5F1` | Alternating section ground, For Rent badge |
| `--color-cream` | `#F3EBE2` | Editorial quotes & testimonials ground |
| `--color-deep-navy` | `#021B32` | Headings, primary CTA, Sold badge |
| `--color-soft-navy` | `#172841` | Body text & navigation |
| `--color-muted-slate` | `#526071` | Muted subtitles & meta (6.4:1 on white) |
| `--color-muted-gold` | `#AE8447` | Restrained luxury accent, hero CTA |
| `--color-deepened-gold` | `#8B642A` | AA gold text & For Rent |
| `--color-dark-brown` | `#372114` | Warm captions on Cream |
| `--color-logo-navy` | `#2A366A` | Logo wordmark & waves |
| `--color-logo-sun` | `#E4A959` | Logo sun |
| `--color-hairline` | `#E6E2DC` | Card borders, scrolled header hairline |
| `--color-field-line` | `#C4BEB5` | Input underline |
| `--surface-page` | `var(--color-pure-white)` | Default page background |
| `--surface-subtle` | `var(--color-soft-alabaster)` | Subtle panel & filter ground |
| `--surface-linen` | `var(--color-light-linen)` | Warm transitional tag ground |
| `--surface-alt` | `var(--color-warm-ivory)` | Alternating sections |
| `--surface-quote` | `var(--color-cream)` | Testimonials |
| `--text-heading` | `var(--color-deep-navy)` | Headings |
| `--text-body` | `var(--color-soft-navy)` | Running text |
| `--text-muted` | `var(--color-muted-slate)` | Meta, second line of H2 |
| `--text-accent` | `var(--color-deepened-gold)` | Eyebrows on light grounds |
| `--text-on-dark` | `var(--color-pure-white)` | Text on photography |
| `--accent` | `var(--color-muted-gold)` | Accent fills |
| `--font-serif` | `"Newsreader", Georgia, "Times New Roman", serif` | Headings, eyebrows, labels in forms |
| `--font-sans` | `"Hanken Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif` | Body & UI |
| `--fs-display` | `4rem` | 64px · Display / Hero |
| `--fs-h2` | `2.75rem` | 44px · Heading / H2 |
| `--fs-h3` | `1.625rem` | 26px · Heading / H3 |
| `--fs-quote` | `1.75rem` | 28px · Editorial / Quote |
| `--fs-eyebrow` | `1.25rem` | 20px · Eyebrow (serif) |
| `--fs-lead` | `1.25rem` | 20px · Body / Lead |
| `--fs-body` | `1rem` | 16px · Body / Regular |
| `--fs-nav` | `0.9375rem` | 15px · Navigation |
| `--fs-small` | `0.875rem` | 14px · Meta / captions |
| `--fs-label` | `0.8125rem` | 13px · UI / Label |
| `--lh-display` | `1.09` | 70px on 64px (Figma frame) |
| `--lh-h2` | `1.14` | Heading / H2 |
| `--lh-h3` | `1.25` | Heading / H3 |
| `--lh-quote` | `1.45` | Editorial / Quote |
| `--lh-lead` | `1.55` | Body / Lead |
| `--lh-body` | `1.65` | Body / Regular |
| `--lh-label` | `1.3` | UI / Label |
| `--fw-regular` | `400` | Default weight (serif & sans) |
| `--fw-medium` | `500` | Nav, buttons, labels |
| `--space-1` | `4px` | Hairline gaps |
| `--space-2` | `8px` | Label → field |
| `--space-3` | `12px` | Icon → text |
| `--space-4` | `16px` | Field gap |
| `--space-5` | `24px` | Card padding, grid gap |
| `--space-6` | `32px` | Block gap |
| `--space-7` | `40px` | Search bar padding |
| `--space-8` | `64px` | Section inner gap |
| `--space-9` | `80px` | Page gutter (1440 frame) |
| `--space-10` | `112px` | Section vertical padding |
| `--container` | `1280px` | Content width |
| `--gutter` | `80px` | Desktop side margin |
| `--header-h` | `88px` | Header height |
| `--hero-h` | `880px` | Hero height (desktop) |
| `--radius-sm` | `2px` | Buttons, inputs, badges |
| `--radius-md` | `4px` | Cards, search bar |
| `--shadow-card` | `0 1px 2px rgba(2, 27, 50, .04), 0 12px 32px -12px rgba(2, 27, 50, .12)` | Testimonial & search cards |
| `--shadow-modal` | `0 24px 64px -16px rgba(2, 27, 50, .28)` | Map & gallery modals |
| `--shadow-text` | `0 2px 24px rgba(2, 27, 50, .28)` | Hero headline readability |
| `--ease-out` | `cubic-bezier(.22, .61, .36, 1)` | Default easing |
| `--dur-fast` | `160ms` | Hover / focus |
| `--dur-base` | `320ms` | Header state, carousel |
| `--dur-slow` | `700ms` | Image zoom |
<!-- tokens:end -->