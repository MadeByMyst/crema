<div align="center">

<img src="assets/logo.webp" alt="Logan'sCafe logo" width="64" />

# Logan'sCafe

### Crafted with care, served with love.

[![Live site](https://img.shields.io/badge/Live_site-madebymyst.github.io/logans--cafe-a8814f?style=for-the-badge&logo=googlechrome&logoColor=white)](https://madebymyst.github.io/logans-cafe/)

</div>

> **This is a concept project.** Logan'sCafe isn't a real café. The menu, owner, quote, address and opening hours are demo content, made to show business website design.

![The Logan'sCafe website](assets/social-card.jpg)

A website for a made-up neighbourhood café, designed and built by [MadeByMyst](https://madebymyst.github.io/). It answers what a visitor wants to know, quickly: what's on the menu, what the place is like, and when it's open.

## The pages

| Page | What's on it |
|---|---|
| `index.html` | The welcome line beside a photo, with today's special pinned on; the menu in short (point at a part to see its photo); Logan's story; a look inside; a word from a regular; and whether it's open right now |
| `menu.html` | The full menu on a printed-style sheet, with dotted lines to the prices. A bar under the header follows you down the page and jumps between coffee, cold drinks and pastries |
| `visit.html` | The address, a simple drawing of the street, how to get in touch, and the opening hours with today's row lit up |

Every page shows "Open now" or "Closed now" in the header, worked out from your own clock. Links to the old one-page site (like `/#menu`) still work: they open the page that part now lives on.

## The look

- **Logan's own brand:** the palm logo, the script wordmark, the cream, espresso and amber colours, and the original Logan'sCafe button, where amber slides in from the left.
- **Type from Google Fonts:** Young Serif for headings, Hanken Grotesk for everything else, and Monsieur La Doulaise for the wordmark and Logan's signature.
- **Icons from Google:** a few Material Symbols, only where they say something (the address, email, hours and the street drawing).
- No gradients, glows or blur. Status is always said in words as well as colour.

## Motion

Lively, but every movement has a reason, and none of it happens if you've asked your device for less motion.

- The headline rises in word by word, the photo is uncovered from the bottom, and today's special is pinned on.
- Parts of each page come up as they scroll into view; photos are uncovered as they arrive.
- Logan's signature writes itself under the story.
- On the menu, each dish and its dotted line follow the one before, and the line in the bar slides to the part you're reading.
- On the visit page, the streets draw themselves and the pins drop into place.

## Simple and fast on purpose

- Plain HTML, CSS and JavaScript. No frameworks, no build step.
- Every photo is stored locally as WebP and sized for the page.
- Works on phones, tablets and desktops, works without JavaScript, and respects "reduce motion" settings.

## Files

| File | What it does |
|---|---|
| `index.html`, `menu.html`, `visit.html` | The pages |
| `styles.css` | Design tokens at the top, then each part, written mobile-first. All the motion is together near the end |
| `script.js` | The opening-hours status, today's row, the menu photos on the home page, the bar on the menu page and the rise-in |

The header and footer are repeated in each page, so change them in all three files. The opening hours are written in three places: the hours card on `visit.html`, the footer, and the `openingHours` list in `script.js`, so change them together.

To run it locally, open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server
```

## Credits

| Asset | Source |
|---|---|
| Photos | [Unsplash](https://unsplash.com/) |
| Fonts | Young Serif, Hanken Grotesk and Monsieur La Doulaise from [Google Fonts](https://fonts.google.com/) |
| Icons | [Material Symbols](https://fonts.google.com/icons) by Google, via Google Fonts |

---

<div align="center">

Made by **[MadeByMyst (Shahab MD)](https://madebymyst.github.io/)**, front-end developer based in Oman.

[![Instagram](https://img.shields.io/badge/Instagram-__mystiqdev72-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/_mystiqdev72/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Mystique--X-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mystique-x-9572b93a7/)

</div>
