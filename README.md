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
- **Where registrations go:** see [Form submissions → Google Sheets](#form-submissions--google-sheets). After a successful send, visitors land on `/programs/registered/`.

## Partner with Us

- **Page:** `/partner/` (linked in the menu, the footer and the teal band on the home page). The "Ways to partner" cards come from `partnershipTypes` in `src/data/site.ts`; the form's service-area checkboxes come from `services`, so they stay in step with the Services section.
- **Form:** `src/components/PartnerForm.astro`. Ticked boxes arrive as one comma-separated line per question.
- **Where requests go:** see [Form submissions → Google Sheets](#form-submissions--google-sheets). After a successful send, visitors land on `/partner/thank-you/`.

## Contact form

The form asks for name, email, organization, service of interest and a message. After a successful send, visitors land on `/thanks/`.

## Form submissions → Google Sheets

All three forms (contact, program registration, Partner with Us) send their submissions to one Google Sheet, through a small script that lives in the sheet ([google-sheets/Code.gs](google-sheets/Code.gs)). Each form gets its own tab, and each submission is one row:

| Form | Tab |
| --- | --- |
| Contact | Contact messages |
| Program registration (all programs) | Program registrations, with a Program column |
| Partner with Us | Partnership requests |

Tabs and column headings are created automatically on the first submission. When a new program adds a question, a new column appears at the end. The script also emails a notification for each submission to the Google account that set it up. The subject says what came in (e.g. "New program registration from Jane Doe – Champions of Tomorrow"), and the email has an **Open the sheet** button that goes straight to that form's tab, followed by all the answers. Reply to the email to answer the visitor. To send copies elsewhere, or turn them off, change `NOTIFY_EMAIL` at the top of the script.

**One-time setup** (about 10 minutes, in the Google account that should own the data):

1. Create a new Google Sheet, for example "D.I.S. website submissions".
2. In the sheet, open **Extensions → Apps Script**. Delete what's in the editor, paste the whole of `google-sheets/Code.gs`, and save.
3. Click **Deploy → New deployment**. Choose the type **Web app**, set **Execute as: Me** and **Who has access: Anyone**, then click **Deploy**.
4. Google asks you to authorize the script. Allow it: it needs the sheet (to add rows) and Gmail sending (for the copies). If you see "Google hasn't verified this app", click **Advanced → Go to … (unsafe)**. It's your own script.
5. Copy the **Web app URL** (it ends in `/exec`). Opening it in a browser should show "D.I.S. form collector is running."
6. In Vercel → Project → Settings → Environment Variables, add `PUBLIC_SHEETS_ENDPOINT` with that URL for Production (and Preview if you want test sites to save too).
7. Redeploy: Vercel → Deployments → the latest one → **Redeploy**, or push any commit.
8. Send a test from each form on the live site and check the rows appear.

**Changing the script later:** paste the new code, then **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. This keeps the same URL, so nothing changes on Vercel. A **New deployment** would create a new URL.

**Good to know**

- The sheet holds personal details, including those of students under 18 and their parents. Share it only with the people who handle registrations.
- Rows are never changed by the website after they're added. You can sort, filter, colour or add your own columns at the end. Don't rename the tabs or the headings in row 1, or new submissions will start new ones.
- If `PUBLIC_SHEETS_ENDPOINT` isn't set, the forms fall back to Formspree (`PUBLIC_REGISTRATION_ENDPOINT`, `PUBLIC_PARTNER_ENDPOINT`, `PUBLIC_FORM_ENDPOINT`) if those are set, and otherwise open the visitor's email app with the details filled in.

## Deploying (Vercel)

The site is a static Astro build; Vercel detects it with no extra configuration.

The Vercel project is connected to https://github.com/Seka-aston/dis-website. Every push to `main` deploys to production automatically; pushes to other branches and pull requests get their own preview URLs. There's no need to run `vercel` by hand. The site lives at **https://www.thedishub.com**; `thedishub.com` redirects there. The domain is registered at Namecheap with its nameservers pointing to Vercel, so its DNS records are managed in Vercel (Team → Domains → thedishub.com), and that's where email (MX) records go too. `SITE_URL` is set to `https://www.thedishub.com` in Vercel; it's the address used in canonical and Open Graph tags.

## Before launch

- Connect the forms to Google Sheets and set `PUBLIC_SHEETS_ENDPOINT` (see Form submissions → Google Sheets).
- Add the phone number and opening hours to the structured data in `src/layouts/Base.astro` once known.
- Switch to the company emails: once the @thedishub.com mailboxes receive mail, set `useCompanyEmails = true` at the top of `src/data/site.ts` and redeploy. The addresses themselves are in `emails` just below it. Until then the site shows the founders' Gmail addresses.

## Notes on the build compared with the design

- Desktop (1440px) matches the design section by section. Phone and tablet sizes scale down the headings, panel padding and hero images. The design has no drawings for those sizes.
- New, as the handoff asks: hamburger menu at 768px and below, the contact form (inside the teal contact panel, under the existing buttons), hover states, fade-up on scroll (turned off with `prefers-reduced-motion`), visible focus rings, a skip link, and the thank-you page.
- The © year updates automatically.
- Fonts load from Google Fonts, as in the design. To make the site faster or more private, self-host them with `@fontsource`.
