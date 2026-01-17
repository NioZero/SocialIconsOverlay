# Twitch Overlay - Agent Notes

Quick guide to modify the overlay (HTML/CSS/JS only).

## Files
- `index.html`: card content and icon classes.
- `styles.css`: layout, colors, fonts, sizes.
- `script.js`: timing loop and animation classes.

## Add a new social card
1) Copy one existing `.card` block in `index.html`.
2) Change the label and username text.
3) Change the icon class (Font Awesome).
4) Add a new modifier class like `is-instagram` and define `--accent` / `--accent-soft` in `styles.css`.

## Change timings
- Open `script.js` and edit `runSequence(2, 600)`.
  - First number: visible seconds per card.
  - Second number: hidden seconds between cards.

## Change animations
- Animations are defined in `script.js`:
  - `logoIn`, `logoOut`, `textIn`, `textOut`.
- Uses animate.css class names (prefixed with `animate__`).

## Change fonts or colors
- Fonts loaded in `styles.css` at the top.
- Accent colors are set per card in `styles.css`:
  - `.card.is-youtube`, `.card.is-twitter`, `.card.is-bluesky`.

## CDN dependencies
- `index.html` loads Font Awesome and animate.css from CDN.
- If offline use is needed, replace CDN links with local files.
