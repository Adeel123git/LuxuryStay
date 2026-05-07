# LuxuryStay HMS — Hotel Management System

A multi-page luxury hotel web application built with **React 18**, **React Router v6**, **Tailwind CSS v4**, and **GSAP**.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Tech Stack

| Technology       | Version | Purpose                          |
|------------------|---------|----------------------------------|
| React            | 18.x    | UI library                       |
| React Router DOM | 6.x     | Client-side routing              |
| Tailwind CSS     | 4.x     | Utility-first styling + theming  |
| GSAP             | 3.12.x  | Hero animations & scroll effects |
| Vite             | 5.x     | Build tool & dev server          |

---

## Project Structure

```
luxurystay/
├── index.html                    # Entry HTML, Google Fonts import
├── vite.config.js                # Vite + Tailwind v4 plugin config
├── package.json
└── src/
    ├── main.jsx                  # React root, BrowserRouter, AuthProvider
    ├── App.jsx                   # Route definitions, layout toggles
    ├── index.css                 # Tailwind v4 @theme tokens, global base styles
    ├── context/
    │   └── AuthContext.jsx       # Global auth state (login, signup, logout)
    ├── data/
    │   └── rooms.js              # Mock room dataset + category list
    ├── components/
    │   ├── Navbar.jsx            # Fixed transparent-to-solid scroll navbar
    │   ├── Footer.jsx            # Multi-column footer with links
    │   └── RoomCard.jsx          # Reusable room listing card component
    └── pages/
        ├── Home.jsx              # Landing page with GSAP hero
        ├── Rooms.jsx             # Room grid with filter + sort
        ├── RoomDetail.jsx        # Individual room with gallery & booking
        ├── About.jsx             # Hotel story, team, contact form
        └── Auth.jsx              # Login / signup split-screen
```

---

## Page Summaries

### `/` — Home
**Purpose:** Primary landing page and brand introduction.

**Sections:**
- **Hero** — Full-viewport background image with GSAP-animated headline (staggered text reveal, scroll-triggered parallax on the background). Two CTAs: "Explore Rooms" and "Our Story".
- **Stats Bar** — Gold accent bar displaying four key hotel metrics (years, suites, restaurants, satisfaction).
- **Featured Rooms** — Grid of three curated rooms using the shared `RoomCard` component.
- **Amenities** — Six-column icon grid showcasing hotel services (dining, spa, pool, bar, valet, concierge).
- **Testimonials** — Three guest quotes in styled card layout with display-font pull quotes.
- **CTA Banner** — Full-bleed image section with a direct "Reserve a Room" call-to-action.

**Key dependencies:** GSAP `ScrollTrigger` for parallax; `gsap.timeline()` for entrance animation sequence.

---

### `/rooms` — Rooms List
**Purpose:** Browsable catalogue of all room types with filtering and sorting.

**Sections:**
- **Page Header** — Decorative section with title and descriptive subtitle.
- **Filter Bar** — Sticky bar (below navbar) with category pill buttons ("All", "Studio", "Deluxe", "Suite", "Villa", "Penthouse") and a price/size sort dropdown.
- **Room Grid** — Responsive 3-column grid of `RoomCard` components, dynamically filtered and sorted. Shows a result count label and an empty state message when no rooms match.

**State:** `activeCategory` (string) and `sortOrder` (string) controlled locally. Filtering and sorting are derived in render — no side effects.

---

### `/rooms/:id` — Room Detail
**Purpose:** Full information page for an individual room, including reservation functionality.

**Sections:**
- **Breadcrumb** — "Home › Rooms › {Room Name}" navigation trail.
- **Image Gallery** — Main image display with clickable thumbnail row; active state indicated by gold border.
- **Room Info** — Category badge, room name, quick stats (view, floor, size, guests), long-form description, highlights list, and amenity pills.
- **Booking Widget** — Sticky right-column widget with check-in/check-out date pickers, guest count selector, price breakdown (rate × nights + 12% tax = total), and a reserve button. Redirects unauthenticated users to `/auth`; shows confirmation state on submit.
- **Similar Rooms** — Row of related `RoomCard`s filtered by the same category (falls back to any 3 rooms if category has no others).

**Auth integration:** Booking widget checks `useAuth()` context — guests are redirected to sign in before confirming a reservation.

---

### `/about` — About & Contact
**Purpose:** Brand storytelling, team presentation, and guest enquiry form.

**Sections:**
- **Hero** — Half-height image banner with hotel exterior photo and page title.
- **Story** — Two-column layout: a portrait-aspect hotel photo + award badge on the left; four narrative paragraphs tracing the hotel's history (1968–present) on the right.
- **Values** — Four-column grid presenting LuxuryStay HMS's core pillars: Craft, Discretion, Sustainability, Legacy.
- **Team** *(anchor: `#team`)* — Four-column grid of leadership portraits (greyscale-tinted) with name and title.
- **Contact** *(anchor: `#contact`)* — Two-column layout: address/phone/email info + a map placeholder on the left; a validated contact form (name, email, subject dropdown, message) with loading state and sent confirmation on the right.

**Form behaviour:** Client-side validation only; submit simulates a 1.2 s async delay then shows a confirmation panel. Wire `handleSubmit` to a real API endpoint in production.

---

### `/auth` — Authentication
**Purpose:** Unified login and account-creation page, hidden from the main navigation layout.

**Layout:** Full-viewport split screen — left panel is an ambient hotel room image with a guest testimonial; right panel contains the auth forms.

**Modes:**
- **Sign In** — Email + password fields. Calls `login()` from `AuthContext`. On success, redirects to `/`. Displays inline error on failure.
- **Create Account** — Name, email, password, confirm password fields. Validates password match client-side. Calls `signup()` from `AuthContext`. On success, redirects to `/`.

**Tab UI:** Two tabs ("Sign In" / "Create Account") switch between modes without a page reload. The Navbar and Footer are hidden on this route (controlled in `App.jsx` via `hideLayout`).

**Auth context (`src/context/AuthContext.jsx`):** Persists user to `localStorage` under the key `ls_user`. Provides `user`, `login()`, `signup()`, and `logout()` to the entire app via React Context. Replace mock logic with real API calls for production.

---

## Theming

All design tokens are defined in `src/index.css` using Tailwind v4's `@theme` directive:

```css
@theme {
  --color-gold-500: #c9a96e;      /* Primary accent */
  --color-obsidian-900: #080808;  /* Page background */
  --color-ivory-100: #f8f2e8;     /* Primary text */
  --font-display: "Cormorant Garamond", serif;
  --font-body: "Jost", sans-serif;
}
```

To change the brand colour, update `--color-gold-*` stops. To swap typography, update `--font-display` and `--font-body` and adjust the Google Fonts import in `index.html`.

---

## Replacing Mock Data

- **Rooms:** Edit `src/data/rooms.js`. Each room object requires: `id`, `name`, `category`, `price`, `size`, `guests`, `floor`, `view`, `shortDescription`, `description`, `amenities`, `highlights`, `images` (array of 3 URLs), `badge` (string or null).
- **Auth:** Replace the `login()` and `signup()` functions in `src/context/AuthContext.jsx` with real HTTP calls to your backend.
- **Contact form:** Replace the `setTimeout` mock in `About.jsx → handleSubmit` with a `fetch` or `axios` POST to your API.
