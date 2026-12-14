# VoluNet — Community Support Hub

A static, front-end prototype for a community support platform. It introduces four planned areas: donation requests, community partnerships, a volunteer network, and volunteer participation tracking.

## Run locally

Open `index.html` in a browser. No build step or dependencies are required. The Google Fonts import is optional; the pages use sans-serif fallback fonts if it is unavailable.

## Pages

- `index.html` — landing page and links to the feature areas
- `donations.html` — sample donation requests, including school supplies
- `partnerships.html` — illustrative community organization listings
- `volunteers.html` — sample volunteer opportunities
- `monitoring.html` — sample participation totals and activity log
- `styles.css` — shared responsive styles
- `app.js` — interactive dialogs and a first-visit guided tour across the site

## Prototype limitations

This version is for layout and feature discussion only. Content and metrics are illustrative placeholders. The guided tour appears on a visitor's first visit and can be replayed with the “Take a site tour” button. Tour completion is remembered in the browser. The volunteer registration and organization dialogs demonstrate the intended interactions, but there is no backend, database, authentication, donation processing, or persistent record storage.

## Possible next steps

1. Confirm the request, partner, and volunteer workflows and user roles.
2. Design a data model and API for requests, organizations, volunteers, and activity logs.
3. Add authentication, consent and privacy controls, and moderation/verification.
4. Replace sample content with backend-connected forms and dashboards.
