# Healthcare & NGO Demo Generator — Project Rules

## Purpose
This project generates **design preview demo websites** for healthcare clinics and NGOs.
All generated pages are sample concepts for design approval only.

## Legal Rules (NON-NEGOTIABLE)
- Every page MUST show the disclaimer: "Unofficial sample concept — created for design preview only."
- Never add fake medical claims, cure guarantees, or fabricated qualifications
- Mark all testimonials as "Sample testimonials for preview"
- Mark all impact stats as "Sample data for preview"
- Never present a demo as an official website

## Image Safety Rules
- Never render `<img src="">`, `<img src="undefined">`, or `<img src="null">`
- Always use SafeImage component with onError fallback
- Unsplash fallback URLs are defined in `src/utils/fallbackImages.js`
- If doctor/founder photo is missing, show initials on a gradient circle

## Architecture
- `src/templates/` — 12 template components (6 healthcare + 6 NGO)
- `src/components/` — shared section components
- `src/utils/` — templateMap.js + fallbackImages.js
- `src/data/leads.csv` — lead data file
- `scripts/` — generateBatch.mjs + generateAll.mjs
- `publish/` — generated static pages (git-ignored in dev)

## Template Business Types
Healthcare: dentist, dermatologist, physiotherapy, diagnostic-center, hospital, ayurveda
NGO: education, women-empowerment, child-welfare, environment, rural-development, health-ngo

## Adding a New Template
1. Create `src/templates/YourTemplate.jsx`
2. Add mapping in `src/utils/templateMap.js`
3. Add Unsplash fallback in `src/utils/fallbackImages.js`
4. Add sample row in `src/data/leads.csv`

## Build & Deploy
- `npm run build` — builds Vite app to `dist/`
- `npm run generate:all` — generates all `publish/{slug}/index.html` pages
- `npm run generate:batch batch_1` — generates only batch_1 rows
- GitHub Actions auto-deploys `publish/` to GitHub Pages on push to main
- Base URL: `https://{username}.github.io/healthcare-premium-demos/`
