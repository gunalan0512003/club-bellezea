# Image verification report: Club Bellezea V2

**Checked on:** 12 December 2026 (re-run for the V2 final fixes on the same day)
**Reference page:** https://nambiarbuilders.com/hospitality/
**Method:** read the live page's `<img>` and `<source>` elements, computed CSS background images,
Elementor motion-effect background layers and `data-bg` attributes, plus every
`/wp-content/uploads/` URL in the page HTML. Then requested each of the 31 photo URLs used by
this project and checked the HTTP status and pixel size.

**Result:** all 31 photos returned **HTTP 200** at the expected pixel size. No photo was
replaced, and no stock, AI-generated or substitute images were added. A code scan found no image
URL from any source other than `nambiarbuilders.com/wp-content/uploads/` or the project's own
local copies of those files.

## Photos used on the official hospitality page (section associations kept)

| Official section | File (under /wp-content/uploads/) | Size | Where it appears on this site |
| --- | --- | --- | --- |
| Hero banner | 2025/07/header-hospitality-v2.jpg | 1920×1080 | Hero |
| Premium Room | 2025/08/premium-room.jpg | 1920×1080 | Premium Room |
| Standard Room | 2025/07/Standard-Room.jpg | 1920×1080 | Standard Room |
| Café Macaron | 2025/07/Cafe-Macaron-new.jpg | 1920×1080 | Café Macaron (main photo), Gallery |
| Celebrate with Elegance | 2025/07/bw-restaurant-v2.jpg | 1920×1000 | Events (main photo), Gallery |
| Where Silence Restores the Soul | 2025/07/bw-spa-v2.jpg | 1920×1000 | Wellness (main photo), Gallery |
| A Court for the Committed | 2025/07/hospitality-bw-img03.jpg | 1920×1000 | Experiences (main photo), Amenities, Gallery |
| Peace & Privacy → Accommodation | 2025/07/Accomodation-new.jpg | 800×1200 | Accommodation, Introduction, Gallery |
| Peace & Privacy → Café, Bistro & Lounge | 2025/07/Cafe-Bistro-Lounge-new.jpg | 800×1200 | Accommodation, Dining |
| Peace & Privacy → Spa & Salon | 2025/07/Spa-n-Salon-new.jpg | 800×1200 | Accommodation |

## Other official Club Bellezea photos already in V2 (kept)

These come from the same official nambiarbuilders.com media library and were already in your V2
project. They are **not** on the current hospitality page, so they have no official section. They
are kept as instructed ("do not remove existing authentic property photographs").

poolPanorama (2025/07/header-hospitality.jpg) · premiumRoomDetail (2023/07/premium-room-v2.jpg) ·
queenRoom (2025/07/qween-room-v2.jpg) · twinRoom (2025/07/twin-room-v2.jpg) · cafeInterior
(2025/07/cafe.jpg) · restaurantBar (2023/07/hospitality-multi-cuisine-rest-bar.jpg) · diningHall
(2025/07/hospitality-bw-img01.jpg) · spaRitual (2025/07/hospitality-bw-img02.jpg) · outdoorPool,
poolside, indoorPool, tableTennis, billiards, conference, meetingRoom, banquetHall, banquetHallWide
(2023/07/hospitality-*.jpg) · poolTerrace, poolNight, badmintonCourt (2022/11/bellezea-*.jpg) ·
gym (2018/11/GYM-bellezea.png).

## Notes

- **No image files were bundled in this ZIP.** The V2 ZIP you uploaded didn't include any either.
  Until you run `npm run images`, every photo loads directly from its official URL. When you run
  it, the original files are copied into `public/images/original/` **byte for byte**, and those
  originals serve large screens. Phones and tablets get smaller WebP copies of the same photos.
- **gym** is the one exception: as in V2, it's cropped to remove the promotional text printed on
  the official PNG. The crop is made from the original file, and the photo itself is unchanged.
- V2 already flagged four photos (tableTennis, billiards, conference, restaurantBar) as looking
  illustrative rather than shot at the property. They are official media-library files and are
  kept unchanged.
- Run `npm run verify:images` at any time to repeat these checks. It also confirms that local
  copies are identical to the official files.

## Re-check for the V2 final fixes (12 Dec 2026)

- `src/data/images.js`, `scripts/image-sources.json` and the image-to-section mapping were **not changed**.
- Each of the 31 official URLs was requested from the live nambiarbuilders.com/hospitality/ page in a real
  browser. **All 31 returned HTTP 200 at exactly the recorded pixel size.** All 10 photos recorded as on-page were
  still referenced by the page's HTML. Total size of the 31 originals: about 3.2 MB.
- `npm run verify:images`: the code scan passed ("only official nambiarbuilders.com photos and local copies of
  them"). The URL checks could not run from the build sandbox used for this update, because its network blocks
  nambiarbuilders.com. Run `npm run verify:images` on your own machine to repeat them.
- The originals are **not bundled** in this ZIP, for the same reason. Run `npm run images` once (see README → Deploy
  to Vercel), or let the Vercel build download them.
