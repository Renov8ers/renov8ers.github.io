# Renov8ers — Official Website (RENOV8ERS LLC, DBA Renov8ers)

Live: **https://renov8ers.github.io/**

Static site (GitHub Pages, $0 tooling) for RENOV8ERS LLC. ROI-first: every service shows
value boost %, estimated $ lift and value per dollar, from the same baseline table as the
STUMF Renov8ers engine (labelled estimates, never quotes).

- `index.html`: the Daylight house. Tap a room and add 2 or 3 upgrades to see them built, priced and ranked by value per $1; then all 12 upgrades ranked, before/after slider, offers (free estimate, $50 walk-around, the work), crew, area, FAQ
- `services.html`: services with ROI numbers, ROI table, bundles, payment planner (12/36/60 mo examples)
- `roi-check.html`: $50 walk-around page with the sample 8-card ROI matrix, numbered on the house, and Stripe checkout
- `work.html`: before/after slider and gallery with lightbox (real crew photos only)
- `contact.html`: 4-step estimate questionnaire, posting to the engine (`engine-config.js`), with a one-tap text/email fallback
- `pay.html`: invoice lookup (`?inv=`) and Stripe pay link; `404.html`, `sitemap.xml`, `robots.txt`
- `assets/`: real photos (+ WebP), brand mark/icons, `og-banner.png` / `og-card.jpg` share images
- `assets/house*.svg`: the house drawing with every upgrade done, used on the inner pages
- `script.js`: menu, slider, planner, lightbox, estimate form, and the one ROI table (`window.R8_ROI`); `house.js`: the tappable house, which reads that table
- `assets/fonts/`: Gabarito (headings), Figtree (text), Inter (logo only), self-hosted (SIL Open Font License, see the `OFL-*.txt` files)

Honesty rules baked in: no reviews or testimonials until real ones exist, no license claims, no invented stats,
no far-zone fee shown, crew phone numbers never shown.

The site before the Daylight house redesign is commit `f0ba0b7`: revert to it to bring the old site back.

## Local preview

```bash
python3 -m http.server 8931   # open http://127.0.0.1:8931/
```
