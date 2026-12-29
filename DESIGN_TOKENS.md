# Design Tokens — Yantrashree Technologies EV Storefront

Extracted strictly from the reference screenshot (`media_1798513752908_94e458f2.jpg`).

## Color Palette (60-30-10)
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--color-frame` | `#EDE5D8` | Outer editorial warm sand/linen backdrop |
| `--color-canvas` | `#FCFBF9` | Primary page background (light off-white) |
| `--color-studio` | `#F3EFE7` | Hero backdrop & product card image studio surface |
| `--color-band` | `#EBE4D9` | Footer & newsletter/alternate section surface |
| `--color-ink` | `#1C1A17` | Primary headings, wordmark, crisp button borders |
| `--color-ink-muted` | `#5C5750` | Secondary body copy, specs, footer links |
| `--color-border` | `#D6CFC3` | Crisp 1px structural card & input borders |
| `--color-border-strong` | `#1C1A17` | Outlined CTA buttons & active states |
| `--color-accent` | `#9E6B40` | Primary cognac accent (active pagination, SIGN UP, underlined CTAs) |
| `--color-accent-hover` | `#855732` | Hover/active state for cognac actions |

## Product Swatch Palette
- **Pearl White**: `#F4F3EF`
- **Obsidian Slate**: `#3D3E40`
- **Bronze Khaki**: `#8D7B61`
- **Cognac Copper**: `#9E6B40`
- **Sage Olive**: `#7A8570`
- **Mist Silver**: `#C5C5C3`

## Typography
- **Display / Headings**: `Montserrat` (`600`, `700`, `800`), crisp uppercase tracking (`0.04em`–`0.08em`)
- **Body / UI**: `Inter` (`400`, `500`, `600`), `tabular-nums` for prices, ranges, and spec tables

## Geometry & Depth
- Card radius: `6px` with `1px solid #D6CFC3`
- Button / Input radius: `3px`–`4px` (sharp Scandinavian editorial feel)
- Outlined primary action: `1px solid #1C1A17`, uppercase tracked label
- Filled accent action: `#9E6B40` background, `#FFFFFF` text
- Active pagination tile: `#9E6B40` square pill, `#FFFFFF` text
- Motion curve: `cubic-bezier(0.16, 1, 0.3, 1)`

## Multi-Page Architecture
1. `/` — Home (Hero, Auto-Scrolling Infinite Theme Carousel, Featured Scooters, Simply Designed pillars, Why Go Electric stats counter, EMI/Savings Calculator, Customer Reviews slider, Footer)
2. `/scooters` — Shop / All Scooters (Filters: Price, Range, Battery, Category, Color; Sort; Working 6-per-page Pagination)
3. `/scooter/:slug` — Product Details (Gallery + zoom, Color switcher, Spec table, Battery breakdown, EMI widget, Pincode checker, Reviews + Add Review form, Related carousel)
4. `/compare` — Side-by-side comparison of up to 3 scooters
5. `/test-ride` — Free Test Ride Booking with showroom/city/date/model picker & confirmation
6. `/about` — Brand story, Scandinavian engineering ethos, charging infrastructure
7. `/contact` — Support center, FAQ accordion, working contact form
8. `/checkout` — Full address, simulated payment (UPI/Card/EMI/Showroom), GST calculation, Order Confirmation
9. `/orders` — Saved order history & test ride bookings from `localStorage`
10. Slide-out **Cart Drawer** & **Wishlist Drawer** accessible from every page
