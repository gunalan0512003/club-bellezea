// ─────────────────────────────────────────────────────────────────────────────
// VERIFIED IMAGE MAPPING — Nambiar Club Bellezea
//
// Every photograph on this site is an ORIGINAL official Nambiar Club Bellezea
// photo from the nambiarbuilders.com media library. No stock, AI-generated or
// substitute images are used anywhere.
//
// Verified 12 Dec 2026 against https://nambiarbuilders.com/hospitality/ by
// inspecting the page's <img> elements, CSS background images, Elementor
// motion-effect layers and data-bg attributes. Every URL below returned HTTP
// 200 at the pixel size recorded in scripts/image-sources.json.
//
// Run `npm run verify:images` at any time to re-check every URL, the official
// page and any locally stored copies.
//
// How a photo is delivered:
//  • Until `npm run images` has been run, each photo loads from its official URL.
//  • After it, large screens get the untouched original file from
//    public/images/original/, smaller screens get resized WebP copies of the
//    SAME photograph. The photograph itself never changes.
// ─────────────────────────────────────────────────────────────────────────────

import sources from '../../scripts/image-sources.json';
import manifest from './image-manifest.json';

export const IMAGE_BASE = sources.base; // https://nambiarbuilders.com/wp-content/uploads/
export const VERIFIED_ON = sources.verified;

/**
 * Where each photograph appears on THIS site, and where it appears on the
 * official hospitality page. Official associations are kept exactly.
 */
export const IMAGE_MAP = {
  // ── Photos used on the official hospitality page (section associations kept) ──
  hero:              { official: 'Hero banner',                            site: ['Hero'] },
  premiumRoom:       { official: 'Premium Room',                           site: ['Premium Room', 'Rooms'] },
  standardRoom:      { official: 'Standard Room',                          site: ['Standard Room', 'Rooms'] },
  cafeMacaron:       { official: 'Café Macaron',                           site: ['Café Macaron', 'Gallery'] },
  restaurantEvening: { official: 'Celebrate with Elegance',                site: ['Events'] },
  spaMassage:        { official: 'Where Silence Restores the Soul',        site: ['Wellness', 'Gallery'] },
  squashPlay:        { official: 'A Court for the Committed',              site: ['Experiences', 'Amenities'] },
  accommodation:     { official: 'Peace & Privacy → Accommodation',        site: ['Accommodation', 'Introduction'] },
  bistroLounge:      { official: 'Peace & Privacy → Café, Bistro & Lounge', site: ['Accommodation', 'Dining'] },
  spaSalon:          { official: 'Peace & Privacy → Spa & Salon',          site: ['Accommodation', 'Amenities'] },

  // ── Other official Club Bellezea photos already in V2 (same media library) ──
  poolPanorama:      { official: null, site: ['Reservations'] },
  premiumRoomDetail: { official: null, site: ['Premium Room'] },
  queenRoom:         { official: null, site: ['Rooms', 'Gallery'] },
  twinRoom:          { official: null, site: ['Rooms', 'Gallery'] },
  cafeInterior:      { official: null, site: ['Café Macaron', 'Introduction', 'Dining'] },
  restaurantBar:     { official: null, site: ['Dining', 'Amenities'] },
  diningHall:        { official: null, site: ['Dining', 'Gallery'] },
  spaRitual:         { official: null, site: ['Wellness', 'Gallery'] },
  outdoorPool:       { official: null, site: ['Wellness', 'Amenities'] },
  poolside:          { official: null, site: ['Gallery'] },
  poolTerrace:       { official: null, site: ['Gallery'] },
  poolNight:         { official: null, site: ['Wellness', 'Gallery'] },
  indoorPool:        { official: null, site: ['Wellness', 'Amenities'] },
  badmintonCourt:    { official: null, site: ['Experiences', 'Amenities', 'Gallery'] },
  tableTennis:       { official: null, site: ['Experiences', 'Amenities'] },
  billiards:         { official: null, site: ['Experiences', 'Amenities'] },
  gym:               { official: null, site: ['Experiences', 'Gallery'] },
  conference:        { official: null, site: ['Events', 'Amenities'] },
  meetingRoom:       { official: null, site: ['Events', 'Amenities', 'Gallery'] },
  banquetHall:       { official: null, site: ['Events', 'Amenities'] },
  banquetHallWide:   { official: null, site: ['Events', 'Gallery'] },
};

const ALT = {
  hero: 'Guests unwinding beside the swimming pool at Nambiar Club Bellezea',
  poolPanorama: 'Swimming pool framed by tropical greenery at Club Bellezea',
  cafeMacaron: 'Mother and child sharing dessert at Café Macaron',
  premiumRoom: 'Premium Room with plush bedding and warm wood interiors',
  premiumRoomDetail: 'Premium Room seating area, wardrobe and entrance',
  standardRoom: 'Standard Room opening onto a private balcony',
  accommodation: 'Guest room with upholstered headboard in soft evening light',
  queenRoom: 'Queen bed dressed with towel swans for arriving guests',
  twinRoom: 'Guest room with headboard lighting and fresh linen',
  bistroLounge: 'Couple dining in the garden at the Café, Bistro & Lounge',
  cafeInterior: 'Café interior with velvet chairs and a tropical mural',
  restaurantBar: 'Table set for dinner at the multi-cuisine restaurant & bar',
  restaurantEvening: 'Couple raising a toast over dinner',
  diningHall: 'Elegant dining hall laid with white linen',
  spaSalon: 'Relaxing treatment at the Spa & Salon',
  spaMassage: 'Guest enjoying a restorative massage',
  spaRitual: 'Spa ritual with warm stones and candlelight',
  outdoorPool: 'Outdoor swimming pool with sun loungers beside the club',
  poolside: 'Poolside terrace with flowering plants and the club building',
  poolTerrace: 'Outdoor pool with loungers under a clear sky',
  poolNight: 'Outdoor pool glowing at dusk in front of Club Bellezea',
  indoorPool: 'Indoor heated swimming pool',
  squashPlay: 'Player mid-rally on the squash court',
  badmintonCourt: 'Indoor badminton court with professional lighting',
  tableTennis: 'Table tennis at the club',
  billiards: 'Billiards table ready for a game',
  gym: 'Gym at Club Bellezea with modern strength equipment',
  conference: 'Presentation in the conference space',
  meetingRoom: 'Boardroom-style meeting room',
  banquetHall: 'Banqueting hall with chandeliers and a coffered ceiling',
  banquetHallWide: 'Spacious banqueting hall prepared for an event',
};

// Focal point used when a photo fills a frame of a different shape, chosen so
// the main subject of each photograph stays in view.
const FOCUS = {
  hero: '62% 50%',
  gym: '50% 18%', // keeps the promotional text of the official PNG out of frame when shown unoptimised
  accommodation: '50% 60%',
  standardRoom: '40% 50%',
  squashPlay: '55% 40%',
  spaMassage: '50% 45%',
  restaurantEvening: '50% 45%',
};

function build(key) {
  const src = sources.photos[key];
  const m = manifest[key];
  const officialUrl = sources.base + src.file;
  const base = {
    key,
    alt: ALT[key],
    focus: FOCUS[key],
    officialUrl,
    officialSection: IMAGE_MAP[key]?.official ?? null,
    illustrative: src?.note === 'illustrative',
  };
  if (m) {
    const url = (w) => `/images/${key}-${w}.webp`;
    const largest = m.original ?? url(m.widths[m.widths.length - 1]);
    const set = m.widths.filter((w) => w < m.width).map((w) => `${url(w)} ${w}w`);
    set.push(`${largest} ${m.width}w`);
    return {
      ...base,
      src: largest,
      srcSet: set.join(', '),
      width: m.width,
      height: m.height,
      lqip: m.lqip,
      local: true,
      ...(key === 'gym' ? { focus: '50% 50%' } : {}),
    };
  }
  return { ...base, src: officialUrl, width: src.w, height: src.h, local: false };
}

export const IMG = Object.fromEntries(Object.keys(sources.photos).map((k) => [k, build(k)]));

// Development safety net: every photo must have alt text and a mapping entry.
if (import.meta.env?.DEV) {
  for (const k of Object.keys(sources.photos)) {
    if (!ALT[k]) console.warn(`[images] missing alt text for ${k}`);
    if (!IMAGE_MAP[k]) console.warn(`[images] ${k} is not in IMAGE_MAP`);
  }
}
