# Changelog

## Unreleased

- Applied client feedback round 2:
  - Added a separate fixed-per-stay `Cleaning fee` on rental detail pages (under the nightly price and as its own row in the technical specification table).
  - Removed crossed-out previous prices (`previousPriceDisplay` / `.price-old`) on `REDUCED` properties so only the new price and `REDUCED` badge are shown.
  - Removed the warm sand background from `.page-head` on `for-sale.html`, `for-rent.html`, `properties.html` and `contact.html` so breadcrumbs and page titles sit cleanly on pure white.
  - Added two alternative desktop layouts for the Single Property view (leaving `property.html` intact for comparison): `property-box.html` (editorial Bento Box surrounded by 3 photos) and `property-overlay.html` (title, badges, location and price overlaid on the bottom-left of the lead photo).
- Applied client feedback round 1 across all prototype views:
  - Kept a single compact search bar on the Homepage (`index.html`) with dynamic price options (`For Sale` purchase brackets vs `For Rent` nightly rates) routing to dedicated `for-sale.html` and `for-rent.html` listing pages.
  - Added dedicated `for-sale.html` and `for-rent.html` views with tailored filters (nightly rate limits and guest capacity for rentals) and collapsed-by-default mobile filter panel (`Filters` toggle with active count).
  - Removed all maps, exact street addresses and map modals; simplified locations across the catalogue and filters to `Casco Antiguo / Old Town` and `La Noria / New Town`.
  - Removed `Featured` status and sorting; introduced `RESERVED` and `REDUCED` market notice badges (with crossed-out previous price on reduced properties).
  - Removed `"From"` prefix from nightly rental prices and highlighted bedrooms and guest capacity on rental cards and single property details.
  - Single property (`property.html`): kept the clean 3-photo desktop gallery (video opens only inside the lightbox); added a full-viewport (`100svh`) mobile Hero with photo or looping video, transparent header, badges + title bottom-left only, and price + `Ref.` moved below above the description.
  - Rebuilt the fullscreen lightbox modal with zero header/caption/side padding, `position: fixed` controls, full-bleed vertical video on mobile (automatically cropping baked-in pillarbox bars), and tap-to-zoom landscape panning.
- Added complete Stage 1 prototype views: Properties Grid (`properties.html`), dynamic Single Property (`property.html`), and Contact (`contact.html`).
- Rebuilt Homepage sections below the untouched Header and Hero (`index.html`) with authoritative `AGENTS.md` copy, live search forwarding, and section rhythm without inter-section dividers.
- Expanded `design-system.html`, `DESIGN_SYSTEM.md`, CSS components and Vanilla JS (`js/properties-data.js`, `js/main.js`) with Property Cards, Filter/Sort toolbar, Infinite Scroll, Back-to-top, Technical Specifications with contextual CEE/ITP legal note, Agent Enquiry Card, Lightbox, Zero-initial-payload Google Maps Modal, and full tablet/mobile responsiveness.
- Added the desktop Design System catalogue with foundations and shared component previews.
- Corrected the Homepage header transition and matched the reference hero introduction to two lines at the desktop target width.
- Fixed the testimonial carousel skipping its second position on wide viewports.
- Improved skip-link focus, section anchors, mock form feedback, color copying and current-section navigation.
- Added a token reference and repeatable PowerShell sync check.
- Removed `assety/` from Git tracking without deleting local source files or rewriting history. Reference PDF and optimized images in `assets/` remain tracked.