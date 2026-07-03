# Mahadev Platform — HighLevel-style Agency Demo

A fully clickable, white-labeled HighLevel-style CRM/agency platform demo for client presentations by **Mahadev Automations & Marketing**. Pure vanilla HTML/CSS/JS — no build step, no dependencies.

## Run it

Any static server works:

```
python -m http.server 4179 --directory .
```

Then open http://localhost:4179 — or in Claude Code, `preview_start` config **ghl** (already in `.claude/launch.json`).

You can also just double-click `index.html` (everything is local; Roboto falls back to system fonts offline).

## What's inside

- **15 modules**, all populated and interactive: Launchpad, Dashboard, Conversations, Calendars, Contacts, Opportunities, Payments, Marketing, Automation, Sites, Memberships, Reputation, Reporting, App Marketplace, Settings.
- **Guided client tour** — spotlight walkthrough across every module with sales copy, keyboard navigation (←/→/Esc), and a closing call-to-action. Auto-offers on first visit; restart anytime via the "Tour" button in the top bar.
- **Live demo data** (`assets/js/data.js`) — one source of truth. Dashboard KPIs, pipeline totals, and reports all derive from the same arrays, and all dates are computed relative to *today*, so the demo always looks current.
- **Working interactions** — send messages (replies come back), drag deals between stages, book appointments, reply to reviews, add workflow steps, check off tasks, search everything (Ctrl+K), switch sub-accounts.

## Demo storyline

Agency: **Mahadev Automations & Marketing** (white-label owner).
Active sub-account: **Radiance Dental & Med Spa** — chosen because it exercises every module (appointments, memberships, reviews, ads reporting). The location switcher lists other niches (fitness, realty, home services) to signal breadth.

Reset the demo anytime: refresh the page (state is session-only by design).

## Structure

```
index.html            app shell (sidebar + topbar + view container)
assets/css/app.css    complete theme
assets/js/data.js     all demo data
assets/js/charts.js   SVG chart generators
assets/js/ui.js       icons, toasts, modals, drawer, formatters
assets/js/views-*.js  module renderers (core / crm / growth / insights)
assets/js/app.js      router, global search, topbar behavior
assets/js/tour.js     spotlight tour engine + steps
```
