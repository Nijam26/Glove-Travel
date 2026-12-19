# ROAM — The Field Atlas

A static 3D travel planner built with HTML, CSS and vanilla JavaScript.
The interface is fully bilingual in **English and Bangla (বাংলা)**.

## Run it

Open `index.html` directly in a modern browser, or serve the folder with any static server
(recommended, since some browsers restrict cross-origin map data loads from `file://`):

```powershell
# from this folder, if Python is available
python -m http.server 8080
```

Then visit <http://localhost:8080>.

The globe uses Three.js from a CDN and country outlines from Natural Earth's
110m GeoJSON. The 197-country travel dataset (capitals, best seasons, budget
estimates, highlights) is bundled locally in `data.js`, so search and the
itinerary planner work even if map outlines fail to load.

Use the **Appearance** button in the header (or **Look** in the mobile dock) to
change the theme, text size, and custom colors. The **EN / বাংলা** switch changes
the whole interface at any time.

## Features

- Custom WebGL globe with drag, inertia, scroll/pinch zoom, country hover and click.
- Country borders baked to a canvas texture, plus a second ID texture for precise picking.
- 197 country profiles with capital, language, currency, best time, budget and highlights.
- One-click English / বাংলা switch, with the choice remembered in `localStorage`.
- Bangla country names, seasons, currencies, language labels, guide copy and itinerary text.
- Search by country, capital, region, currency or two-letter code.
- Search works in English and Bangla — try “Japan” or “জাপান”, and “Dhaka” or “ঢাকা”.
- Region filters that dim markers outside the selected continent.
- Itinerary planner with editable nights, automatic route shortening, budget and
  distance estimates, and a generated day-by-day outline.
- Route arcs drawn on the globe, persisted in `localStorage`.
- First-visit “How it works” guide with an always-available help button.
- Fixed mobile dock for Explore, Itinerary, Look (appearance) and Guide.
- Larger hit areas, clearer labels and a persistent “tap a country” prompt on the globe.
- **Appearance panel** with four preset themes (Field, Abyss, Ember, Paper),
  a four-step text-size selector and custom color pickers.
- Customize background, font color, sidebar, accent, globe color and country-map colors;
  all changes are saved locally and update the 3D globe immediately.
- Larger base typography throughout, including label, helper and itinerary text.
- Responsive layout, keyboard shortcuts (`Ctrl/Cmd K`, `/`, Esc) and reduced-motion support.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and dependencies |
| `styles.css` | Visual system, layout and responsive design |
| `app.js` | Globe renderer, interaction, search and planner logic |
| `data.js` | Local country travel dataset |
| `i18n.js` | English/Bangla interface copy and localization helpers |
| `theme.js` | Preset themes, custom colors, text-size scale and globe palette |

Costs are intentionally rough planning estimates in USD per traveller per day,
excluding international flights. Always check current travel advice before booking.
