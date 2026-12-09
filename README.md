<div align="center">

<img src="assets/logo.webp" alt="Crema logo" width="64" />

# Crema

### Crafted with care, served with love.

[![Live site](https://img.shields.io/badge/Live_site-madebymyst.github.io/crema-a8814f?style=for-the-badge&logo=googlechrome&logoColor=white)](https://madebymyst.github.io/crema/)

</div>

> **This is a concept project.** Crema isn't a real café. The menu, story, address and opening hours are demo content, made to show business website design.

![The Crema website](assets/social-card.jpg)

A website for a made-up neighbourhood café, designed and built by [MadeByMyst](https://madebymyst.github.io/), in **Arabic and English**. It answers what a visitor wants to know, quickly: what's on the menu, what the place is like, and when it's open.

Crema was called Logan'sCafe until December 2026. It was renamed so the café isn't anyone's in particular: crema is the golden layer on a good espresso, which only shows up when everything is done properly.

## Two languages

| | Address | Reads |
|---|---|---|
| English | [madebymyst.github.io/crema/](https://madebymyst.github.io/crema/) (the root) | left to right |
| Arabic | [madebymyst.github.io/crema/ar/](https://madebymyst.github.io/crema/ar/) | right to left |

Every page has a link to the same page in the other language (EN / عربي in the header). Both share one `styles.css`, one `script.js` and one `assets/` folder; `script.js` reads the language from `<html lang>`.

## The pages

| Page | What's on it |
|---|---|
| `index.html` | The welcome line beside a photo, with today's special pinned on; the menu in short (point at a part to see its photo); why it's called Crema, signed with the wordmark; a look inside; and whether it's open right now |
| `menu.html` | The full menu on a printed-style sheet, with dotted lines to the prices. A bar under the header follows you down the page and jumps between coffee, cold drinks and pastries |
| `visit.html` | The address, a simple drawing of the street, how to get in touch, and the opening hours with today's row lit up |

Every page shows "Open now" or "Closed now" in the header, worked out from your own clock. Links to the old one-page site (like `/#menu`) still work: they open the page that part now lives on.

## The look

- **The café's own brand:** the palm logo, the script wordmark, the cream, espresso and amber colours, and its button, where amber slides in from the side you read from.
- **Light and dark.** It follows your device until you pick one with the button in the header, and remembers the choice as `crema-theme` (shared with the [dashboard](https://madebymyst.github.io/crema-dashboard/)).
- **Type from Google Fonts:** Young Serif for headings, Hanken Grotesk for everything else, and Monsieur La Doulaise for the wordmark. In Arabic: El Messiri, IBM Plex Sans Arabic and Aref Ruqaa.
- **Icons from Google:** a few Material Symbols, only where they say something (the address, email, hours and the street drawing).
- No gradients, glows or blur. Status is always said in words as well as colour.

## Motion

Lively, but every movement has a reason, and none of it happens if you've asked your device for less motion.

- The headline rises in word by word, the photo is uncovered from the bottom, and today's special is pinned on.
- Parts of each page come up as they scroll into view; photos are uncovered as they arrive.
- The wordmark writes itself under the story, in the direction the page reads.
- On the menu, each dish and its dotted line follow the one before, and the line in the bar slides to the part you're reading.
- On the visit page, the streets draw themselves and the pins drop into place.

## Simple and fast on purpose

- Plain HTML, CSS and JavaScript. No frameworks, no build step.
- One stylesheet for both directions: logical properties (`margin-inline-start`, `inset-inline-end`...) and a `--dir` token that turns slides, nudges and arrows round in Arabic.
- Every photo is stored locally as WebP and sized for the page.
- Works on phones, tablets and desktops, works without JavaScript, and respects "reduce motion" settings.

## Files

| File | What it does |
|---|---|
| `index.html`, `menu.html`, `visit.html` | The English pages |
| `ar/index.html`, `ar/menu.html`, `ar/visit.html` | The Arabic pages |
| `styles.css` | Design tokens at the top (each colour light first, dark second), then each part, written mobile-first. All the motion is together near the end |
| `script.js` | The theme switch, the opening-hours status, today's row, the menu photos on the home page, the bar on the menu page and the rise-in |

The header and footer are repeated in each page, so change them in all six files. The opening hours are written in three places, in both languages: the hours card on `visit.html`, the footer, and the `openingHours` list in `script.js`, so change them together. Prices are on `index.html` (the special and the "from" prices) and `menu.html`, and they match the dashboard's `data.js`.

To run it locally, open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server
```

## Credits

| Asset | Source |
|---|---|
| Photos | [Unsplash](https://unsplash.com/) |
| Fonts | Young Serif, Hanken Grotesk, Monsieur La Doulaise, El Messiri, IBM Plex Sans Arabic and Aref Ruqaa from [Google Fonts](https://fonts.google.com/) |
| Icons | [Material Symbols](https://fonts.google.com/icons) by Google, via Google Fonts |

---

<div align="center">

Made by **[MadeByMyst (Shahab MD)](https://madebymyst.github.io/)**, front-end developer based in Oman.

[![Instagram](https://img.shields.io/badge/Instagram-__mystiqdev72-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/_mystiqdev72/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Mystique--X-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mystique-x-9572b93a7/)

</div>
