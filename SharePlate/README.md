# SharePlate – Smart Food Rescue Platform

A responsive multi-page static website built with HTML5, CSS3 and Vanilla JavaScript.

## Run locally
1. Extract `SharePlate.zip`.
2. Open `SharePlate/index.html` in a modern browser.
3. Navigate using the header.

No build step, server, package manager or backend is required.

## Features
- Landing page, Explore Food, Donate Food, Dashboard and About pages.
- Demo food listings initialized on first visit.
- Search, category/location/availability filters and sorting.
- Food details and quantity-validated reservations.
- Donation form with quantity and date validation.
- Dashboard statistics, recent activity and a CSS bar chart.
- LocalStorage persistence across refreshes.
- Responsive mobile navigation and layouts.

## Data storage
The demo uses browser LocalStorage keys:
- `shareplate_foods`
- `shareplate_reservations`

Data is local to the browser and is not shared between devices or users. To reset the demo, clear these keys in DevTools > Application > Local Storage.

## Notes
- Demo listings and testimonials are fictional sample content.
- Food photos use remote Unsplash image URLs and therefore require an internet connection to load.
- This is a frontend demonstration only. It does not provide real authentication, messaging, donor verification, food-safety checks or server-side reservation locking.
- For a real deployment, add a secure backend, verified donor/collector accounts, consent-aware contact handling, and robust food-safety and collection workflows.
