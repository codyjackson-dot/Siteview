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

## ProTech — field tickets, hours and daily reports (`/protech/`)

Crew app on the same accounts and backend. Daily field tickets (labour, equipment,
material, third party — hours and quantities only, client rep signs on site) are written
straight into SiteView's own field-ticket list at `/tenants/{tid}/lems` with status
"Field complete", so the office prices, approves and invoices them in SiteView as usual;
SiteView can accept the on-site client signature in one tap. Hours (clock in/out or
manual, daily/weekly OT split, supervisor approval, CSV export) live at
`/tenants/{tid}/timesheets`; sending a ticket adds each crew member's hours to their
timesheet. Daily reports (weather, crew, equipment, work, quantities, delays, safety,
visitors, photos) live at `/tenants/{tid}/dailyReports`. Sent tickets and completed
reports are filed as PDFs to the site's `Field Tickets` / `Daily Reports` folders and
noted in the site activity log. Works offline after the first sign-in. Needs the rules in
`rules/` published.

## BidTech — estimates and proposals (`/bidtech/`)

Office estimating app on the same accounts and backend, for administrators and project
managers (field leads and viewers are turned away — it holds costs and margins). Estimates
for decommissioning, remediation, reclamation and environmental drilling are built from
sections of priced lines (cost, sell, category markups, contingency, discount, GST) using a
shared rate library, with quick builders that turn site quantities into a priced section.
Proposals export as a lettered PDF (lump sum, section prices or full unit-rate breakdown).
Estimates live at `/tenants/{tid}/estimates`, the rate library and settings at
`/tenants/{tid}/estLib/library` and `/estLib/settings`. A proposal can be filed to a linked
site's `Proposals` folder in SiteView, and a won estimate pushes awarded scopes and budget
lines to that site. Works offline after the first sign-in. Needs the rules in `rules/`
published.

## ReportTech — Phase I and Phase II ESA reports (`/reporttech/`)

Its own app on the same accounts and backend. Reports live at `/tenants/{tid}/esaReports`
(report settings at `esaReports/_settings`). A report reads its site, client, location and land use
from SiteView, and a Phase II reads the site's LogTech soil project (`soilProjects` / `soilLogs` /
`soilAnalytical`): borehole summary, stratigraphy and field screening, lab results screened against
Alberta Tier 1 (with LogTech's Tier 2 overrides), findings by APEC and a borehole location figure.
A Phase I covers the records review, site reconnaissance, interviews and APECs, and a Phase II can be
started from it with the APECs carried across. Narrative sections draft themselves and can be edited.
Exports as an editable Word file or print/PDF; issuing locks the report and files the Word file to the
site's `Reports` folder. Photos taken in the app are filed to the site's `Photos` folder. Needs the
rules in `rules/` published.
