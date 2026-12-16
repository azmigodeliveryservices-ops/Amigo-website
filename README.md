# AZMIGO MVP Front-end Prototype

## Run it
Extract the ZIP, then open `index.html` in a modern browser. No build step is required.

## Included in this iteration
- Responsive AZMIGO landing page and service catalogue
- Booking request form with local browser storage
- Customer profile creation demo
- Rider/driver application form
- Merchant registration-interest form
- Admin dashboard preview with local records, booking status changes, and JSON export
- Cash payment option; online payment marked as coming soon

## Important limitations
This is a front-end prototype, not a production booking platform. Data is stored only in the browser's local storage on the device used. There is no secure authentication, shared database, server-side validation, dispatch workflow, notifications, GPS tracking, payment gateway, or production admin access. Do not enter sensitive personal or payment information. The demo admin dashboard is not password-protected.

## Recommended production architecture
Before public launch, connect a backend API and managed database, implement secure role-based authentication (customer, rider, merchant, admin), server-side booking and dispatch logic, audit logs, consent-based location sharing, and payment gateway integration. Use HTTPS, backups, access controls, privacy notices, and a tested incident/support process. Confirm applicable Philippine permits and authorizations before offering paid passenger transport and delivery services.

## Suggested next production milestone
Build the secure backend/database and authentication first, then connect the booking form and admin dashboard to the shared database. Live tracking and online payments should follow after operational and legal requirements are confirmed.
