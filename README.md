# DIS website

Production build of the approved design in `../design/index.html` for Dynamic Innovative Solutions LLC (D.I.S. One Stop Center). Static site: Astro 7 + Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/ locally
```

## Where things are

| Path | What |
|---|---|
| `src/styles/global.css` | Design tokens (colours, fonts, radii, breakpoints) in Tailwind's `@theme`, plus a few shared classes. Tailwind 4 keeps its theme in CSS; there is no `tailwind.config.js`. |
| `src/data/site.ts` | All copy: company details, nav, pillars, the 10 services, ways of working, audiences, values, and the leadership bios (short and full), LinkedIn URLs and emails. |
| `src/components/` | One component per page section, plus `Icon.astro` (the design's line icons) and `ContactForm.astro`. |
| `src/layouts/Base.astro` | `<head>`: SEO meta, Open Graph, favicons, LocalBusiness structured data, scroll fade-up script. |
| `src/pages/index.astro` | The home page. `src/pages/thanks.astro` is where the contact form lands after it is sent. |
| `src/assets/images/` | Photos (stock images and the two headshots). |
| `src/assets/brand/` | Logo files. |
| `public/` | Favicons and `og-image.jpg`. |

## Photos

The section photos are free stock images from Unsplash (Unsplash License: free for commercial use, no attribution required). Replace them with the client's own photos when available. Keep the file names in `src/assets/images/` and update the `alt` text in the matching component.

| File | Section | Source |
|---|---|---|
| `hero-team.jpg` | Hero, tall | https://unsplash.com/photos/fm4B1xWEIsU |
| `hero-training.jpg` | Hero, small | https://unsplash.com/photos/HETN8rHahA8 |
| `hero-entrepreneur.jpg` | Hero, small | https://unsplash.com/photos/pP_g_3qea0E |
| `service-credentialing.jpg` | Service #10 | https://unsplash.com/photos/s3hlZ-gdfdQ |
| `who-we-serve.jpg` | Who we serve | https://unsplash.com/photos/PqZNF90tfyU |
| `about-office.jpg` | About (a stock office, not 21 Saco Street) | https://unsplash.com/photos/lZkRGePI5HA |
| `headshot-munyaneza.jpg`, `headshot-kabagambe.jpg` | Leadership | Supplied by the client (Dr. Kabagambe's replaced Dec 2026 with a 1080×1399 original). |

Astro resizes the photos and converts them to WebP on build. `npm run placeholders` regenerates the favicons and the Open Graph image from the logo (it never overwrites existing photos).

## Programs

`src/data/programs.ts` holds the programs. Each one gets a card on the home page (while it's active), a card on `/programs/`, and its own page at `/programs/<slug>/` with a registration form.

- **Add a program:** copy an entry, give it a new `slug`, and fill in what you know. Facts left empty (`''`) are not shown on the site, so leave them empty until they're provided and never guess a date or price.
- **Status:** `open` (taking registrations), `upcoming` (announced, registration not open), `running` (in progress) or `closed` (moves to "Past programs" and off the home page).
- **Form questions:** name, email and phone are always asked; add program-specific ones in `questions`. With `askGuardianIfMinor: true`, participants who pick "17 or younger" must give a parent or guardian's contact details.
- **Where registrations go:** to the Formspree form in `PUBLIC_REGISTRATION_ENDPOINT` if set, otherwise to the contact form's (`PUBLIC_FORM_ENDPOINT`), otherwise the visitor's email app opens (see Contact form). After a successful send, visitors land on `/programs/registered/`.

## Partner with Us

- **Page:** `/partner/` (linked in the menu, the footer and the teal band on the home page). The "Ways to partner" cards come from `partnershipTypes` in `src/data/site.ts`; the form's service-area checkboxes come from `services`, so they stay in step with the Services section.
- **Form:** `src/components/PartnerForm.astro`. Ticked boxes arrive as one comma-separated line per question.
- **Where requests go:** to the Formspree form in `PUBLIC_PARTNER_ENDPOINT` if set, otherwise to `PUBLIC_FORM_ENDPOINT`, otherwise the visitor's email app opens. After a successful send, visitors land on `/partner/thank-you/`.

## Contact form

The form (name, email, organization, service of interest, message) has two modes:

- **With a form service (recommended):** create a free form at https://formspree.io, then set the environment variable `PUBLIC_FORM_ENDPOINT` to its URL (e.g. `https://formspree.io/f/abcdwxyz`) in Vercel → Project → Settings → Environment Variables, and redeploy. Submissions are emailed to whoever owns the Formspree form, and visitors land on `/thanks/`.
- **Without it (current default):** pressing "Send message" opens the visitor's email app with the message filled in, addressed to the company email.

## Deploying (Vercel)

The site is a static Astro build; Vercel detects it with no extra configuration.

The Vercel project is connected to https://github.com/Seka-aston/dis-website. Every push to `main` deploys to production automatically; pushes to other branches and pull requests get their own preview URLs. There's no need to run `vercel` by hand. The public URL used for SEO tags comes from `SITE_URL` if set, otherwise from Vercel's production URL.

## Before launch

- When the domain is live, add it in Vercel and set `SITE_URL` (e.g. `https://www.example.com`) so canonical and Open Graph URLs use it.
- Set `PUBLIC_FORM_ENDPOINT` (see Contact form).
- Add the phone number and opening hours to the structured data in `src/layouts/Base.astro` once known.
- Switch to the company emails: once the @disonestop.com mailboxes receive mail, set `useCompanyEmails = true` at the top of `src/data/site.ts` and redeploy. The addresses themselves are in `emails` just below it. Until then the site shows the founders' Gmail addresses.

## Notes on the build compared with the design

- Desktop (1440px) matches the design section by section. Phone and tablet sizes scale down the headings, panel padding and hero images. The design has no drawings for those sizes.
- New, as the handoff asks: hamburger menu at 768px and below, the contact form (inside the teal contact panel, under the existing buttons), hover states, fade-up on scroll (turned off with `prefers-reduced-motion`), visible focus rings, a skip link, and the thank-you page.
- The © year updates automatically.
- Fonts load from Google Fonts, as in the design. To make the site faster or more private, self-host them with `@fontsource`.
