# Aurelle Beauty

Marketing site for a makeup artist. The business name is a placeholder. Change it in `src/config/site.ts`.

The design system, shared layout, and every page in `docs/SPEC.md` are in place. The hero and the services banner are still lifes. The portrait and portfolio frames are empty until real photographs are supplied. The contact form posts to Netlify Forms after the site is deployed.

```bash
npm run dev
npm run build
npm run preview
```

`npm run dev` is the local server. `npm run preview` serves the static build.

Empty portrait and portfolio frames, the share image, and the monogram:

```bash
python3 scripts/generate-placeholders.py
```

Run that again after changing the business name so the share image and monogram follow it. It does not overwrite the hero or the services banner.

The hero and services still lifes are already in `public/images`. `scripts/optimize-stills.mjs` encodes them from the original files named at the top of that script.
