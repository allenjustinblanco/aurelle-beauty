# Aurelle Beauty — site specification

Phase 3 of 3. This document is the plan for the whole site and the record of what is built. Every page is implemented. The hero and the services banner are photographs. The portrait and the portfolio frames are still empty, waiting for real photographs of the artist and of clients.

## Placeholder name

**Aurelle Beauty.**

The name lives in one place: the `name` constant in `src/config/site.ts`. The header, footer, document title, meta description, and the about sentence read it from there. After a rename, regenerate the share image and the monogram:

```bash
python3 scripts/generate-placeholders.py
```

The script reads `name` from `src/config/site.ts`. The favicon and the apple touch icon use the first letter.

## Pages

The smallest site that covers the brief. Pricing is not its own page. It sits on Services, and the home page previews it.

| Page | Path | Status |
| --- | --- | --- |
| Home | `/` | Built |
| Services | `/services` | Built |
| Portfolio | `/portfolio` | Built |
| About | `/about` | Built |
| Booking | `/booking` | Built |
| Contact | `/contact` | Built. The form posts to Netlify Forms. |
| Not found | `/404` | Built |

The `nav` array in `src/config/site.ts` points at these paths. Contact is in that array so the page is reachable from the header. The footer repeats the same links and adds “Write a message” under the contact markers.

Home sections keep their ids (`#services`, `#portfolio`, `#about`, `#booking`) so older in-page addresses still work. The header no longer uses them.

### Home (built)

1. Hero. Italic eyebrow, one headline, one paragraph, one primary action, one text link, one still-life frame.
2. Services. Four appointments in a ruled list. Each row is an index, a name, a description, and a price marker.
3. Portfolio. Four of the six frames, then a link to `/portfolio`.
4. About. One true sentence, a note that there is no product shop, a biography marker, and the portrait frame.
5. Booking. How a date is held, then a link to `/booking`. The calendar is not on this page.

### Services (built)

- H1: Services.
- Intro: the same facts as the home list, with room for a longer note per service.
- Banner still life at `public/images/services/banner.jpg`, full width of the content column, native 3:2. JPEG, WebP, and AVIF, with `srcset`. No people.
- One block per service from the `services` array, extended with:
  - the summary already written
  - `[Client to supply: what the appointment includes]`
  - `[Client to supply: duration]`
  - the existing price marker
- Bridal party must not invent a headcount. Use `[Client to supply: how many people a bridal-party booking covers]`.
- A text link to `/booking`.
- No packages, add-ons, or crossed-out prices.

### Portfolio (built)

- H1: Portfolio.
- Intro: “Bridal days, evenings, and the details in between.”
- All six images in `portfolio` in `src/config/site.ts`, at their native aspect ratios, with the caption under each.
- When a real photograph replaces a file, replace the caption and the alt text in that same array.
- No category filters, no lightbox, no before-and-after unless the client supplies a real pair and asks for it.
- No generated faces. The frames on the page are empty until those photographs exist.

### About (built)

- H1: About.
- Portrait at `public/images/about/portrait.jpg`.
- The biography replaces `[Client to supply: a short biography in your own words.]`.
- A second section, “The appointments,” lists the four services already in `services` and links to `/services` and `/booking`. It does not add a biography.
- No timeline, awards, press logos, years in business, or training claims unless the client writes them and they are true.
- No staff grid. One person does the work unless the client says otherwise.

### Booking (built)

- H1: Book a date.
- The same three steps as the home page.
- The inline calendar lives here. The home page links to `/booking` and does not embed the calendar. One embed.
- `[Client to supply: cancellation policy]`
- `[Client to supply: what a client should do before the appointment]`
- The deposit action, same config as phase 1.
- Do not invent a studio address or a call time.
- The page is ivory. The black booking band stays on the home page only.

### Contact (built)

The form posts to Netlify Forms. A valid response shows “Thank you. Your message has been sent.” A failed request says the message could not be sent and links to `/booking`. It does not claim success when the request failed.

- Fields: name, email, phone (optional), event date (optional), message.
- Each control has a visible label. Optional fields say so. Event date has a short hint.
- Required: name, email, message. Email must be an address that includes `@` and a domain.
- Invalid submit: the first invalid field is focused, each error is tied with `aria-describedby`, and a form-level alert says some fields need attention.
- The prerendered form has `name="contact"`, `method="POST"`, `action="/"`, `data-netlify="true"`, `netlify-honeypot="bot-field"`, and a hidden `form-name` input.
- The same fields are in `public/__forms.html`, which is the static copy Netlify detects if it does not read the React markup.
- A filled honeypot is not submitted and is not treated as a success.
- The notification address is not on the page. In Netlify, turn on form detection, redeploy, then set the notification email for the `contact` form. Until that address is set, submissions still land in the Netlify forms list, and no email is sent.
- Phone, public email, and service area stay as the footer markers until they are real.
- No map.
- A privacy page is still outstanding before this form is used in public. The form collects a name, an email, and a message.

### 404 (built)

One headline, one sentence, one link back to the home page. It uses the same header and footer.

## Visual direction

Aurelle Beauty should look like a small fashion studio’s stationery, not a software landing page. The page is warm paper (ivory), set in a high-contrast serif for titles and a plain modern sans for everything you read in paragraphs. Black is the ink. Gold is a short rule, the index numbers, and the focus ring. Blush is the text selection and the empty portrait field. Nothing glows, nothing is on a gradient, and sections are separated by a hairline rather than by cards.

The home page is left-aligned. The hero is a headline with a tall still life beside it from 768px up. Services are a ruled list, the way a menu is printed. The portfolio is a two-column run of frames. The booking band is the only full-bleed black field, so the ask at the end of the page has a different weight without adding decoration.

Luxury here is the type size, the line length, and how little else is on the page.

## Design tokens

Source of truth: `src/styles/global.css`. Components use these variables. Do not add new hex values in a component.

### Color

Neutrals do the work. Gold and blush are accents. Contrast is against ivory `#F3EEE6` unless noted. Ratios are WCAG 2.2.

| Token | Hex | Use | Contrast |
| --- | --- | --- | --- |
| `--ivory` | `#F3EEE6` | Page background, text on black | 16.0:1 on `--black` |
| `--ivory-deep` | `#E4DDD2` | Hover fill of an ivory button on the black band | 13.7:1 with `--black` text |
| `--black` | `#161311` | Text, primary button, booking band | 16.0:1 on ivory |
| `--black-soft` | `#2C2824` | Primary button hover, muted fill on the black band | 12.7:1 with ivory text |
| `--muted` | `#E7DFD4` | Image wells, secondary button hover | Black text on it passes |
| `--muted-foreground` | `#5C564E` | Secondary copy, captions | 6.3:1 on ivory |
| `--border` | `#A89F93` | Section rules, list rules | Decorative structure. Input borders use `--input` |
| `--input` | `#847C72` | Field borders, when forms exist | 3.6:1 on ivory (non-text UI) |
| `--gold` | `#7A5C30` | Rules, index numbers, eyebrow, focus ring, link underline | 5.4:1 on ivory |
| `--gold-on-dark` | `#C4A574` | The same roles inside `.theme-inverse` | 7.9:1 on `--black` |
| `--blush` | `#E7D0C8` | Text selection, portrait placeholder field | Black text on it is 12.6:1 |
| `--blush-deep` | `#7A4E48` | Reserved if blush is ever used as text | 6.0:1 on ivory |
| `--destructive` | `#9A4038` | Form errors, when forms exist | 5.8:1 on ivory |

Semantic aliases used by the button and the shadcn theme: `--background`, `--foreground`, `--primary`, `--primary-foreground`, `--primary-hover`, `--secondary`, `--muted`, `--border`, `--ring`. `.theme-inverse` reassigns them so a primary button on the black band is ivory with black text, and the gold token switches to `--gold-on-dark`.

There is no automatic dark theme. The black band is a section, not a mode.

### Type

Two families, self-hosted with Fontsource (latin and latin-ext):

- Display: Cormorant Garamond, weights 500 and 600, plus 500 italic. Fallback: Iowan Old Style, Palatino, Palatino Linotype, serif.
- Body and UI: Outfit, weights 400 and 500. Fallback: Avenir Next, Segoe UI, sans-serif.

| Role | Size | Line height | Notes |
| --- | --- | --- | --- |
| Caption | 0.875rem (14px) | 1.45 | Figure captions |
| UI | 1rem (16px) | 1.5 | Navigation, buttons |
| Body | 1.125rem (18px) | 1.6 | Paragraphs. Measure max 38rem |
| Eyebrow | 1.25rem (20px) | 1.3 | Display italic, gold |
| H3, service index | 1.5rem (24px) | 1.2 | Display |
| H2 | `clamp(2rem, 1.2rem + 1.6vw, 3rem)` | 1.08 | 32–48px |
| H1 | `clamp(2.5rem, 1.2rem + 3vw, 4.25rem)` | 1.02 | 40–68px. Slight optical tracking `-0.015em` on the H1 only |

Headlines use `text-wrap: balance`. Paragraphs use `text-wrap: pretty`. No uppercase labels, no tracked-out small caps.

### Spacing

4px base. The scale is `--space-1` through `--space-10`: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Do not use 20px or 28px steps.

Page gutter: 16px under 768, 32px from 768, 48px from 1024.

### Radius

`--radius` is 2px for buttons and, later, inputs. Images and frames are square. The shadcn radius steps are all pinned to 2px so a later component cannot turn into a pill.

### Elevation

- `--shadow-sm`: `0 1px 2px rgb(22 19 17 / 6%)` — reserved, unused on the home page.
- `--shadow-md`: `0 8px 24px rgb(22 19 17 / 8%)` — the open mobile menu only, so the sheet separates from the page.

### Containers

- `--container`: 70rem (1120px). The home page uses this.
- `--container-wide`: 80rem (1280px). Reserved for the portfolio page if a gallery needs it.
- `--measure`: 38rem. Paragraphs.

### Breakpoints

| Name | Width | What changes |
| --- | --- | --- |
| — | under 768 | Single column. Menu button. |
| md | 768 | Desktop nav. Hero splits. Services become a row. Portfolio is two columns. Footer is three columns. |
| lg | 1024 | Hero gap and padding increase. About splits (portrait left, text right). Booking splits. Section padding becomes 96px. |
| xl | 1280 | No further layout change. |
| — | 1440 | Review width. The 1120px column sits in more margin. |

Media queries repeat the pixel values because they cannot read custom properties.

### Components

| Component | Where | Notes |
| --- | --- | --- |
| `Base.astro` | `src/layouts/Base.astro` | Document shell, skip link, header, main, footer, meta. |
| `Header.astro` | `src/components/Header.astro` | Wordmark, primary nav, mobile disclosure. |
| `Footer.astro` | `src/components/Footer.astro` | Name, nav, contact markers. |
| `Button` | `src/components/ui/button.tsx` | shadcn button (cva, Radix `Slot`, `cn`). Restyled. |
| `MenuGlyph`, `CloseGlyph` | `src/components/icons.tsx` | Phosphor `List` and `X`, regular weight. |
| `BookingStatus.astro` | `src/components/BookingStatus.astro` | Calendar and deposit, or the fallback. |
| `BookingEmbed.tsx` | `src/components/BookingEmbed.tsx` | Cal.com inline embed. Mounted only when the URL is real. |
| `ContactForm.tsx` | `src/components/ContactForm.tsx` | Contact form island. Validates in the browser, then posts to Netlify Forms. |
| `Still.astro` | `src/components/Still.astro` | `picture` with AVIF, WebP, and JPEG `srcset` for the two still lifes. |

Button variants:

- **Primary** (`default`): black fill, ivory text, 44px tall, 16px horizontal padding, 2px radius. Hover `#2C2824`. On the black band the fill flips to ivory.
- **Secondary** (`outline`): 1px foreground border, transparent fill, hover uses `--muted`.
- **Tertiary** (`ghost` and `link`): text with a gold underline. The hero’s second action is an `a.inline-link`, not a second filled button.
- **Icon**: 44×44, unused on the home page. The menu control is a native `summary`, with the word Menu or Close, so it is not icon-only.

States for buttons and links: hover, focus-visible (2px gold outline, 2px offset), active, disabled (opacity 0.5, no pointer events). Disabled contrast is the WCAG exception for inactive controls. Transitions are 200ms, easing `cubic-bezier(0.2, 0, 0, 1)`. Durations on the scale are `--duration-fast` 120ms, `--duration` 200ms, `--duration-slow` 250ms. The home page uses 200ms. `prefers-reduced-motion: reduce` removes transitions, the menu has no motion of its own, and smooth scrolling turns off.

The mobile menu is a `details` element. It works without JavaScript. With JavaScript, choosing a link closes it, and Escape closes it and returns focus to the Menu control. The panel is a solid ivory sheet under the header. It does not fade in, because a fade let the page show through the type.

### shadcn

Initialized with the Radix Nova preset. `components.json` records `iconLibrary` as `phosphor`. Lucide is not installed and must not be added. Phosphor is the only icon set. If a later `shadcn add` pulls an icon from another set, replace it with a Phosphor icon before the page ships.

React is used for the button (server-rendered, no hydration), for `BookingEmbed` (a client island, and only when the calendar URL is configured), and for `ContactForm` (a client island on `/contact`). The rest of the page is static Astro.

## Booking

Config: `site.bookingUrl` in `src/config/site.ts`.

Placeholder, and not a real account:

```
https://cal.com/your-username/appointment
```

`isBookingConfigured()` returns false for that exact URL, for any URL whose path contains the segment `your-username`, for empty strings, and for anything that is not `https://cal.com/` or `https://www.cal.com/`.

When it is false, the home page does not load Cal.com. The hero action says “How booking works” and moves to the booking band. The band says online booking is not open and shows `[Client to supply: Cal.com booking link]`. There is no button that goes nowhere.

When it is true:

- The hero action says “Check availability” and still moves to the band.
- The band shows “Open the calendar”, a real link to the same URL (new tab, `rel="noopener noreferrer"`).
- `BookingEmbed` loads Cal.com’s official embed script (`https://app.cal.com/embed/embed.js`) and draws the month view into `#booking-calendar`. The `calLink` is the URL path without the leading slash.
- The link remains the path that works if the embed is blocked.

Do not invent a username. Do not point this at someone else’s calendar.

The embed is on `/booking` only. The home page links there.

## Payments

Visitors never see the word Stripe, a key, or a test-mode explanation.

Config: `site.depositUrl` in `src/config/site.ts`. Placeholder:

```
https://buy.stripe.com/placeholder_deposit
```

This is a Payment Link URL. It is public. A Stripe secret key does not belong in the repo, in `netlify.toml`, or in a `PUBLIC_` / `VITE_` variable.

`isDepositConfigured()` returns false for that placeholder, for an empty string, for any `buy.stripe.com` path that contains `placeholder`, and for any other host.

When it is false, the copy says the deposit keeps the date and that payment from this page is not open, followed by `[Client to supply: deposit payment link]`. No button.

When it is true, a secondary button “Pay the deposit” links to that URL in a new tab. The balance is described as paid at the appointment. There is no second checkout. If the client later wants the balance paid online, add `balanceUrl` the same way and say so in the copy. Do not add the `stripe` npm package or PaymentIntents unless a Payment Link cannot do the job.

Assumption behind the copy: a deposit holds the date, and the rest is paid in person. The client can change that policy. Until they do, the site says this and only this.

## Image plan

The hero and the services banner are real still lifes, encoded by `scripts/optimize-stills.mjs` as JPEG, WebP, and AVIF. They are not upscaled past the source file. The portrait and the six portfolio frames are still empty. `scripts/generate-placeholders.py` draws those as a flat field, a hairline, and a subject line. It does not overwrite the hero, the banner, or draw a person. It still regenerates the share card and the monogram when the name changes.

Shared direction for the real photographs:

Editorial, not advertising. One window, light from the left, soft and directional, with a real shadow. No ring light, no colored gels, no high-key white, no neon, no blue hour. The grade stays inside the brand: ivory highlights, a black anchor (cloth, a compact, an edge of the room), antique gold metal, dusty blush in powder, lip, or fabric. If a person is in the frame, the skin is not heavily smoothed. Backgrounds are quiet: ivory plaster, warm stone, or near-black. Feeling of a 50mm or 85mm lens, shallow depth of field. No text in the photograph. No props that fight the palette.

Portfolio photographs have to be real appointments. Do not generate a face and present it as a client, the artist, or finished work. The portrait has to be a real photograph of the person who does the makeup.

| Path | Ratio | Pixels | Where it goes | What to photograph |
| --- | --- | --- | --- | --- |
| `public/images/hero/hero.jpg` plus `.webp`, `.avif`, and `-560` of each | 864:680 | 864×680 | Home hero, bleeding to the right edge from 768px up | Still life, cropped from the 3:4 source so the compact, blush, and brush sit in the frame. The empty wall above them is trimmed. The objects are not cut. No hands, no faces. |
| `public/images/about/portrait.jpg` | 3:4 | 1200×1600 | Home about (left of the text from 1024px), and the about page | The artist, head and shoulders or three-quarter, window light, ivory or warm-gray ground, clothing in black or ivory. This file has to be the real person. The current frame is a blush field with the line “Artist portrait.” |
| `public/images/portfolio/01.jpg` | 4:5 | 1400×1750 | Home and portfolio | Bridal makeup in daylight. The face may be in frame only if the photograph is a real client and they have agreed to it. |
| `public/images/portfolio/02.jpg` | 3:4 | 1200×1600 | Home and portfolio | An evening look. Warmer, lower light. Black clothing is appropriate. The current frame is black so the slot reads as empty and shows the dark end of the palette. |
| `public/images/portfolio/03.jpg` | 1:1 | 1400×1400 | Home and portfolio | A tight crop of lip and cheek. No full identity required. |
| `public/images/portfolio/04.jpg` | 4:5 | 1400×1750 | Home and portfolio | Bridal party, or a second bridal look, same light as 01. |
| `public/images/portfolio/05.jpg` | 3:2 | 1800×1200 | Portfolio page only | Wider view of getting ready. Quiet background, no clutter, no venue signage. |
| `public/images/portfolio/06.jpg` | 4:5 | 1400×1750 | Portfolio page only | A daytime look, brighter ivory setting. |
| `public/images/services/banner.jpg` plus `.webp`, `.avif`, and `-768` of each | 3:2 | 1152×768 | Services page header. Not used on the home page. | Still life, cropped from the 4:3 source to 3:2. Four brushes, a gold compact, blush powder. No hands, no faces. The source is 1152px wide, so it is not enlarged to 1800. |
| `public/images/og/og.jpg` | 1.91:1 | 1200×630 | Open Graph and Twitter card | Not a photograph. A designed card: ivory field, a short gold rule, the business name in the display serif, the line “Makeup for weddings and events.” Regenerated by the script when the name changes. |
| `public/favicon.svg` | 1:1 | 32 viewBox | Browser tab | The first letter of the business name, black on ivory. |
| `public/favicon.ico` | 1:1 | 32×32 | Fallback for `/favicon.ico` | Same monogram. |
| `public/icons/apple-touch-icon.png` | 1:1 | 180×180 | Apple home screen | Same monogram, with a short gold rule. |

The home page shows hero, portrait, and portfolio 01–04. The services banner and portfolio 05–06 are already at their final paths so the later pages can use them without renaming.

## Client-supplied items

Shown on the site today:

- `[Client to supply: bridal makeup price]`
- `[Client to supply: bridal party price]`
- `[Client to supply: event makeup price]`
- `[Client to supply: lesson price]`
- `[Client to supply: a short biography in your own words.]`
- `[Client to supply: what the appointment includes]` (each service)
- `[Client to supply: duration]` (each service)
- `[Client to supply: how many people a bridal-party booking covers]`
- `[Client to supply: cancellation policy]`
- `[Client to supply: what a client should do before the appointment]`
- `[Client to supply: Cal.com booking link]`
- `[Client to supply: deposit payment link]`
- `[Client to supply: phone number]`
- `[Client to supply: email address]`
- `[Client to supply: service area]`
- The contact-form notification email is set in Netlify, not printed on the page.

Still needed, not all of it on the public pages:

- Business name, if it is not Aurelle Beauty
- Portrait and the six portfolio photographs. The hero and the services banner are in place.
- The notification email for the contact form, set in Netlify after form detection is turned on and the site is redeployed
- Production domain (set `site.url`, no trailing slash)
- Whether prices should be public. If not, replace the price markers with “Price discussed when booking.”
- Whether they work on location, in a studio, or both — one sentence, in their words
- Social profiles, only if they want them linked. Do not add icons with empty addresses.
- Any biography facts they want published (training, approach). Do not add years, awards, or certifications unless they write them.
- A privacy policy, before the contact form is used in public or the live calendar embed ships. The form is already wired.

## Assumptions

1. The name Aurelle Beauty is temporary and is the only name in the interface.
2. No phone, email, address, city, or social account was provided, so none is invented. “Service area” is the marker instead of a city.
3. The site does not say “studio” or “come to us” or “we come to you”. The booking step says “Meet at the agreed time.”
4. Prices will be published once supplied. No number is shown. Currency is not shown. If they publish prices, confirm the currency before adding a symbol. USD is the assumption to confirm, not a displayed fact.
5. A deposit holds the date. The balance is paid at the appointment, in person. There is no online balance payment.
6. Payments are Stripe Payment Links (a public URL). No secret keys, no Stripe SDK.
7. The calendar is Cal.com. The placeholder URL is not an account.
8. No testimonials, reviews, client logos, statistics, awards, years of experience, or certifications appear, because none were supplied.
9. Portfolio images will be real client work with permission. Until then the frames are empty fields with a subject line, and the alt text says the frame is empty.
10. The contact form posts to Netlify Forms once the site is deployed and form detection is on. There is still no privacy page. Add one before the form is used in public. Cal.com and Stripe process data on their own pages once those links are real. A local preview does not deliver the message; a failed POST shows the error state.
11. `site.url` is empty, so there is no canonical URL and the Open Graph image is a root-relative path. Set the domain before sharing the link in social posts.
12. The four services are the ones in `services`. Rename, add, or remove them in that array.
13. Navigation points at `/services`, `/portfolio`, `/about`, `/booking`, and `/contact`. Contact was added to the original four-item nav so that page has a header path.
14. The site is English only.
15. The site is static HTML. `@astrojs/netlify` is not installed. Add it when a route needs on-demand rendering. `netlify.toml` sets the build command `npm run build`, publish directory `dist`, and Node 22. Astro 7 requires Node `>=22.23.4`.
16. The monogram is the first letter of the current name.
17. Security headers in `netlify.toml` are `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a locked-down camera, microphone, and geolocation policy. A Content-Security-Policy is deliberately not set. Add one when the Cal.com embed is live, and allow `https://app.cal.com` and `https://cal.com`.
18. The footer year is the year at build time.

## Stack

Astro 7, React 19 (islands only), Vite, Tailwind CSS 4, shadcn/ui (Radix, one button), TypeScript, Phosphor icons, Fontsource. Deploy target is Netlify as a static site.

## Build

```bash
npm run dev
npm run build
npm run preview
```

`npm run build` must finish with no errors. It prerenders `/`, `/services`, `/portfolio`, `/about`, `/booking`, `/contact`, and `/404`.
