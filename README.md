# SiteView — Retired Environmental

Single-file web app. Accounts, data and files live in the `siteview-cloud` Firebase
project; this repository holds only the page (`public/index.html`).

Every push to `main` publishes the page to GitHub Pages through the workflow in
`.github/workflows/pages.yml`. `firebase.json` is here for an optional Firebase
Hosting deploy of the same folder.

## SafeTech — field safety forms (`/safetech/`)

Crew safety app on the same accounts and backend: FLHA (living, with revisions and
close-out), JSA, tailgate meetings, site / vehicle / equipment inspections, permits
(ground disturbance, hot work, confined space, lockout, powerline), working alone,
incident and spill reports, site ERP, orientations. Records live at
`/tenants/{tid}/safetyRecords`; each finished record is filed as a PDF to the site's
`Safety/<form>` folder in SiteView, corrective actions become SiteView tasks, and the
site activity log is updated. Works offline after the first sign-in (service worker +
Firestore persistence). Needs the rules in `rules/` published.
