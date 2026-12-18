# Ismail Sons Builders — Construction · Real Estate · Marketing

React + Vite + Tailwind CSS v4 + Lucide icons. Mobile-first, responsive website.

## Run / build
- Double-click `start-website.bat`, or `npm install` then `npm run dev` → http://localhost:5173
- `npm run build` → `dist/` (one self-contained `index.html` + `sitemap.xml`, `robots.txt`, hosting rewrites)
- `dist/index.html` also works when double-clicked (uses `#/` links offline; clean URLs when hosted)

## Pages (SEO-friendly URLs)
`/` · `/about` · `/construction` + `/construction/{house-construction | commercial-construction | grey-structure-construction | renovation-remodeling}` ·
`/real-estate` + `/real-estate/{property-buying | property-selling | property-consultation | commission-based-services}` · `/properties` · `/properties/:id` ·
`/marketing` · `/projects` + `/projects/:slug` (case studies) · `/clients` · `/blog` + `/blog/:slug` · `/contact`

## Editing content (simple file-based CMS)
| What | File |
|---|---|
| Phone, WhatsApp, email, address, hours, registrations, service areas, social links | `src/data/site.js` |
| Google Analytics ID (`gaId`) and form endpoint (`formEndpoint`) | `src/data/site.js` |
| Construction / real estate / marketing service text | `src/data/services.js` |
| Portfolio case studies (scope, before/after, stages, final photos) | `src/data/portfolio.js` |
| Blog posts | `src/data/blog.js` |
| Testimonials, partners, team, values, history | `src/data/content.js` |
| Property listings | `src/data/properties.js` |
| Photos | `src/data/images.js` (replace stock photos with your own) |

Set `showSampleNotice: false` in `site.js` once sample projects/properties/testimonials are replaced with real ones.

## Before launch
1. Replace placeholder phone/WhatsApp (`+92 300 0000000`), email, address, registrations and team names in `site.js` / `content.js`.
2. Set `formEndpoint` (e.g. Formspree or Web3Forms) so quote/inquiry forms are emailed to you. Until then, leads are kept only in the visitor's browser.
3. Set `gaId` to your GA4 measurement ID for analytics (page views, form leads, WhatsApp clicks are tracked).
4. Set `domain` in `site.js` (used for canonical URLs and `sitemap.xml`), rebuild, then upload `dist/` to hosting with SSL enabled.
   `.htaccess` (Apache/cPanel, forces HTTPS), `_redirects` (Netlify) and `vercel.json` are included so clean URLs work.

## Forms & spam protection
Quote, property and contact forms validate Pakistani mobile numbers and emails, and block spam with a hidden honeypot field,
a minimum fill time, a 30-second resubmit limit and a no-links rule.

## Admin portal (`/admin`)

Edit the website without touching code: every page's text and photos, services, projects, properties, blog posts, testimonials, partners, team, values, history, contact details and settings. You can add, edit, reorder, duplicate and delete entries, upload photos, and show or hide home page sections.

**Default password: `admin123`.** Change it under *Admin → Password* and click **Save changes**.

### How to edit and publish
1. Double-click **`start-admin.bat`**. It opens http://localhost:5173/admin.
2. Make your changes and click **Save changes**. They are written to `src/data/cms.json`, and uploaded photos go to `public/uploads/` (the previous version is kept as `cms.json.bak`).
3. Double-click **`build-website.bat`**, then upload the contents of `dist/` to your hosting.

### Good to know
- `/admin` on the live website runs in **preview mode**. A static website cannot change its own files, so changes saved there only show in that browser. Use *Backup & restore → Download* to export them as `cms.json`, then place that file in `src/data/` and rebuild.
- The password only keeps casual visitors out of the editor. It is **not** real security, because the website has no server. Nobody can change the live site through `/admin`; they could only change their own copy in their own browser.
- *Inquiries* only lists forms submitted in the same browser. To receive every inquiry, set **Form endpoint URL** in *Site settings*.
- In any page text you can write `{name}`, `{years}`, `{founded}` or `{areas}`; they are filled in from Site settings.
- The original content stays in `src/data/*.js`. *Backup & restore → Reset all content* goes back to it.
