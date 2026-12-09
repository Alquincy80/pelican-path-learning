# Pelican Path Learning v1

Al's original kids education web game (ages 4–8). Static site — plain HTML/CSS/JS, no build step, no external images (emoji/CSS/SVG art only).

## Run it
Open `index.html` in any browser, or serve the folder:

```bash
cd ~/workspace/pelican-path-learning
python3 -m http.server 8000
# then visit http://localhost:8000
```

## What's inside
- **Home:** title, the 6 friends (Pelican Guide, Pip, Mina, Barnaby, Tilly, Ollie),
  age path picker (4–5 Shallow Creek, 6 Riverbend, 7–8 Open Bayou — changes game difficulty),
  and a grid of all **22 categories**.
- **9 playable mini-games** (5 rounds each, stars, encouraging feedback, optional sound/voice):
  Phonics letters, Counting, Colors, Shapes, Math, Spelling word-builder,
  Patterns (Mazes & Puzzles), Music rhythm tap-back, Animals matching.
- **13 print & play subjects:** friendly activity pages with one printable-style
  activity each, showing the learning-book direction.
- **Parent section:** pricing display only (Free starter, $7.99/month, $49.99/year).
  No payment integration, no checkout.
- Stars and settings save in the browser (localStorage).

## Files
- `index.html` — page structure
- `style.css` — bright bayou styling, big tap targets, phone-friendly
- `app.js` — all data, games and logic

© 2026 Pelican Path Learning, created by Albert Q. Lightfoot.
