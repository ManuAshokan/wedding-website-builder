# Gopika & Haripriyan — Wedding Invitation

A bilingual (Malayalam / English) wedding invitation built with Next.js, React
and Tailwind CSS. The site ships **two themes** that visitors can switch between
with a button in the header:

| Theme | Look |
| --- | --- |
| Cream & gold | Warm ivory/cream paper, forest green, gold accents, colour photography |
| Black & white | Pure monochrome, desaturated photography |

The choice is remembered in `localStorage`, so a guest keeps the theme they
picked. Both themes share the same content, fonts and components.

## Where things live

```
app/
  page.tsx                     providers + <Landing />  → the "You're Invited" landing
  invites/
    page.tsx                   providers + <Site />     → the full wedding invitation
  content.ts                   all guest-facing copy, in ml + en
  globals.css                  Tailwind + the two palettes
  components/
    Site.tsx                   picks the theme
    ClassicInvitation.tsx      cream & gold layout
    Invitation.tsx             black & white layout
    Landing.tsx                preloader + "You're Invited" hero + View Invitation
    ThemeProvider.tsx          theme state + localStorage
    ThemeToggle.tsx            the sun / moon button
    LanguageProvider.tsx       ml/en state + localStorage
    LanguageToggle.tsx         the globe button
    Icons.tsx                  sun, moon and globe glyphs
    Countdown / Gallery / RsvpForm / Reveal
```

## Landing page (`/`)

The landing page lives at `/` and is an elegant invitation landing page in the
spirit of the original design (preloader, "You're Invited", couple, wedding
date, time and a **View Invitation** button). Clicking **View Invitation**
routes to the full invitation at `/invites`, which plays its own hero and
scroll-reveal animations.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

> On Windows, if PowerShell blocks `pnpm`, use `pnpm.cmd dev`.

## Editing content

All copy lives in **`app/content.ts`**, typed as a `Content` object with one
entry per language (`ml` and `en`):

- `hero`, `invitation`, `groom`, `details`, `welcome`, `gallery`,
  `rsvp`, `footer`
- Language-independent values — the countdown target (`dateISO`), map link,
  contact phone numbers and image paths — are in the `shared` object.

The navbar links (Invitation, Gallery, Details) are English-only in both
language modes, so they are not part of the localized content.

Edit both the `ml` and `en` block for any change.

A handful of display headings stay in English in both languages by design: the
`G & H` navbar monogram and the countdown, gallery and RSVP headings. They are
read from `fixedHeadings` at the bottom of `app/content.ts` (which pulls the
English values), so the Malayalam versions in `content.ml` are kept but not
shown. The `keep-serif` / `keep-script` classes in `globals.css` stop the
Malayalam font from overriding their Latin typography.

### Language toggle

`app/components/LanguageProvider.tsx` keeps the chosen language in
`localStorage` (`wedding-language`) and updates `<html lang>`. Malayalam uses the
`font-malayalam` utility, which swaps every display font for Noto Serif
Malayalam — the Latin fonts have no Malayalam glyphs.

The switch is a compact globe button in the header (and footer). It shows the
language you will switch **to** — `EN` while reading Malayalam, `ML` while
reading English.

### Theme toggle

`app/components/ThemeProvider.tsx` stores the choice in `localStorage`
(`wedding-theme`) and `Site.tsx` renders the matching layout. The button next to
the globe shows the theme you will switch **to**: a moon (black & white) while
you are on cream & gold, a sun (colour) while you are on black & white. The line
icons live in `app/components/Icons.tsx`.

### Theming

`app/globals.css` defines one set of utility names (`bg-forest`, `text-gold`, …)
driven by `--t-*` variables. Each theme re-declares those variables in its own
scope class:

- `.theme-classic` — cream & gold
- `.theme-mono` — black & white

Change a colour once and it updates every section of that theme.

### Replacing the photos

1. Put the full-resolution camera files in `images-original/` (gitignored, never
   deployed).
2. Choose which original fills each slot in `scripts/optimize-images.mjs`
   (`hero.jpg`, `bride.jpg`, `groom.jpg`, `gallery-01.jpg` … `gallery-18.jpg`).
3. Run:

   ```bash
   pnpm images
   ```

   This creates correctly oriented, web-sized copies in
   `public/images/optimized/` and a 1200×630 social preview at
   `public/images/og.jpg`.

The output filenames never change, so `app/content.ts` only needs editing when
you add or remove a gallery slot. The originals are never modified. Grayscale is
applied with CSS in the black & white theme only, so the optimized files keep
their original colour.

## RSVP form

The form is currently **client-side only** — it shows a confirmation but does
not store responses. Before going live, connect it to a backend such as:

- a Next.js Server Action that appends to a database or Google Sheet,
- an API route that sends email/WhatsApp notifications, or
- a hosted form service (Formspree, Tally, etc.).

The submit handler is in `app/components/RsvpForm.tsx`.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Run the production build |
| `pnpm lint` | Run ESLint |
| `pnpm images` | Generate optimized photos and social preview |

## Deployment

The whole site is static and can be deployed to Vercel or any Node.js host.
Set `NEXT_PUBLIC_SITE_URL` to the public URL (defaults to
`https://wedding.invites.vercel.app`) so social previews resolve to absolute
links.

Only one URL is needed now — the two themes are switched in the page, not by
hostname.

### SEO routes

- `/robots.txt` — allows all crawlers and points at the sitemap.
- `/sitemap.xml` — lists the single invitation page.
- `/` — canonical URL via the metadata `alternates` setting.
