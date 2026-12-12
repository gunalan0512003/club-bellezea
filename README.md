# Nambiar Club Bellezea: luxury hospitality website (V2 redesign)

Built with React 18, Vite 5, Tailwind CSS 3, Framer Motion and Lucide icons, in plain JavaScript ES modules.

## Quick start

Requires **Node.js 18 or newer**.

```bash
npm install
npm run images         # optional: stores the official photos locally (needs internet; run once)
npm run dev            # http://localhost:5173
npm run build          # production build in dist/
npm run preview        # serve the production build
npm run verify:images  # re-check every photo against nambiarbuilders.com
```

## Photos: original official images only

Every photo on the site is an original official Nambiar Club Bellezea photo from the
nambiarbuilders.com media library. No stock, AI-generated or substitute images are used.
See **IMAGE-VERIFICATION.md** for the full check and the section-by-section mapping.

- `src/data/images.js` is the **verified image mapping**. `IMAGE_MAP` records, for each photo,
  its section on the official hospitality page and where it appears on this site.
- `scripts/image-sources.json` lists each original file path, its size, and whether it appears on
  the official page.
- Until you run `npm run images`, each photo loads from its official URL. After you run it, the
  untouched original files sit in `public/images/original/` and serve large screens. Smaller screens get
  WebP copies of the same photo, plus a blur-up placeholder. If a download ever fails,
  that photo keeps loading from its official URL. Nothing is ever swapped for another image.
- Commit `public/images/` and `src/data/image-manifest.json` after running it. The Vercel build
  (`npm run build:vercel`) runs the step automatically if they are missing.

## Booking and contact

All in `src/data/site.js`:

| | |
| --- | --- |
| Reservations phone | +91 89042 14441 (`tel:+918904214441`): the only phone number on the site |
| Reservations email | id-reservation@nambiarhospitality.com (`mailto:id-reservation@nambiarhospitality.com`): the only email on the site |
| Book Your Stay | the official Maximojo booking engine linked from the hospitality page's "Book Now" buttons |
| Enquire Now | email to reservations with a subject line filled in (stay, dining, event or spa) |

`booking.nambiarbuilders.com` is also linked from the official page and is kept as `LINKS.bookingAlt`.

Calls to action appear in the navbar, hero, room chapters and room dialog, Café Macaron, Events, Wellness,
Accommodation, Services, the Reservations section, the footer, and a reservations bar on phones (Call · Email · Book).

## Design

| Colour | Hex | Tailwind name |
| --- | --- | --- |
| Deep Emerald | #102D26 | `emerald` |
| Midnight Green | #0B211C | `midnight` |
| Champagne Gold | #C4A46C | `gold` (`gold-dark` #7A5F33 for small text on light backgrounds, WCAG AA) |
| Warm Ivory | #F5F0E6 | `ivory` |
| Pearl White | #FAF9F5 | `pearl` |
| Charcoal | #292A27 | `charcoal` |

Typography: Playfair Display (display, self-hosted variable font) and DM Sans (text).

**Motion (Framer Motion):** opening curtain page transition. "Aperture" cinematic image reveals with a
slow zoom and parallax (`Aperture` in `primitives.jsx`). Word-by-word text reveals and staggered lists.
A pinned horizontal sports gallery, a hover-preview dining list, an amenities index with a changing
framed photo, and expanding Accommodation panels. An animated filterable gallery with a lightbox, a
scroll-progress line, and smooth in-page navigation. Fill-rise button interactions. All animation
respects `prefers-reduced-motion`.

## Page sections (`src/sections/`, in order)

Hero, Intro, Rooms (Premium Room and Standard Room chapters), CafeMacaron, Dining, Amenities,
Experiences, Events, Wellness, Accommodation, Gallery, Services, Reservations. Then `Footer`.

## Project structure

| Path | What it holds |
| --- | --- |
| `src/data/site.js` | Reservations phone and email (the only contact details on the site), booking URL, enquiry links, address, social, navigation |
| `src/data/images.js` | Verified image mapping, alt text, focal points, local/remote switch |
| `src/data/content.js` | Copy from the official page, rooms, venues, amenities, events, services, gallery |
| `src/components/ui/primitives.jsx` | `Aperture`, `SplitText`, `Reveal`, `Stagger`, `Img`, `Button`, `TextLink`, `Rule`, `SectionHeading` |
| `src/components/layout/` | `Navbar`, `Footer`, `Curtain` (opening transition), `ScrollProgress`, `BookingBar` |
| `scripts/download-images.mjs` | Downloads originals, keeps them unchanged, writes responsive copies |
| `scripts/verify-images.mjs` | Checks URLs, sizes, the official page and local copies, and scans the code for non-official images |

## Quality

- Semantic landmarks, skip link, labelled sections, visible focus, keyboard-operable dialogs and
  lightbox (Esc, ←, →) that return focus when closed, swipe in the lightbox, touch targets of 44 px or larger.
- Images use `srcset`/`sizes`, intrinsic sizes, lazy loading below the fold and high fetch priority for the hero.
- SEO: descriptive title and meta, Open Graph image with dimensions, Hotel JSON-LD with telephone,
  email and a ReserveAction, `robots.txt`.
- Tested at 1920, 1440, 1366, 1024, 768, 390 and 360 px wide (with and without reduced motion): no horizontal scrolling, no console errors, and the hero headline always clears the navbar.

## Deploy to Vercel

The site is static (React + Vite). There's no backend and there are no environment variables.
`vercel.json` already sets: framework **Vite**, build command **`npm run build:vercel`**, output directory **`dist`**.

### Recommended: commit the photos once, so the build never needs the internet

```bash
npm install
npm run images          # downloads the 31 official photos (~3.2 MB) into public/images/ and writes src/data/image-manifest.json
npm run verify:images   # optional: should end with "All photos verified."
git add public/images src/data/image-manifest.json
git commit -m "Add official Club Bellezea photos"
```

When those files are committed, `npm run build:vercel` prints "Optimised images already present: skipping download"
and just runs `vite build`.

If you skip this step, the Vercel build tries to download the photos itself (30-second timeout per photo,
one retry). If a download fails, the build still succeeds and that photo loads straight from its official
nambiarbuilders.com URL. A photo is never swapped for a different one.

### Option A: GitHub + Vercel dashboard

1. Push the repository to GitHub. It can hold the `club-bellezea/` folder as is, or that folder's contents at the root.
2. In Vercel, go to **Add New → Project** and import the repository.
3. **Root Directory**: set it to `club-bellezea` if the project sits in that folder. Leave it blank if the contents are at the repository root.
4. Leave the Framework preset (Vite), Build Command and Output Directory as detected. `vercel.json` sets them.
5. Click **Deploy**.

### Option B: Vercel CLI

```bash
cd club-bellezea
npx vercel          # preview deployment (accept the detected settings)
npx vercel --prod   # production
```
