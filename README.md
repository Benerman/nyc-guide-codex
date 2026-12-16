<img src="assets/icon.svg" width="64" height="64" alt="">

# NYC Holiday Trip guide (Dec 20-23, 2026)

A day-by-day family itinerary that works offline on phones: stops with addresses, hours,
gluten-free notes, menu highlights, walking and subway legs, and schematic route maps.

## Files

| File | What it holds |
| --- | --- |
| `data.js` | All trip content. Edit this to change the plan. |
| `app.js` | Rendering, maps, checklists, offline status. |
| `styles.css` | Styles (light and dark). |
| `sw.js` | Service worker that saves the site for offline use. |
| `manifest.webmanifest` | Lets phones add it to the home screen. |

## Updating

1. Edit `data.js` (or any other file).
2. Bump `VERSION` in `sw.js` so phones fetch the new copy.
3. Merge to `main`; GitHub Pages republishes in about a minute. Phones show a "newer version" banner.

Personal details (hotel, phone numbers, confirmation codes) are deliberately kept out: the site is public.
The Brooklyn station field on the Info tab is stored only on each phone.
