# CreoFlow Website & Portals (`creoflow.in`)

## Folder Structure
- `index.html` — Main landing page (with DPDP cookie banner, real review placeholder notice, INR pricing fix, legal footer links)
- `about.html` — About CreoFlow
- `pricing.html` — Transparent INR pricing (capped revisions, clear turnaround)
- `contact.html` — Contact form with DPDP Act 2023 consent checkbox
- `privacy.html` — Privacy Policy (DPDP Act, 2023 + Grievance Officer details)
- `terms.html` — Terms & Conditions (Governing law: New Delhi, India)
- `refund.html` — Refund & Cancellation Policy
- `portal.html` — Client Portal (Auth, order tracking, submit brief with DPDP consent checkbox)
- `staff.html` — Internal Salaried Team Portal (queue, PM view, salary, shift attendance)
- `admin.html` — Admin Dashboard
- `404.html` — Custom branded 404 page
- `robots.txt` — Blocks Google from indexing `admin.html` and `staff.html`
- `CNAME` — Custom domain `creoflow.in`
- `css/style.css` — Shared dark-mode styles
- `js/cookies.js` — Shared cookie consent banner
- `js/firebase-config.js` — Centralized Firebase config (update with your keys once)

## Before Going Live (Checklist)
1. Replace placeholders in `js/firebase-config.js` (and portal HTML files if using inline config) with your real Firebase project credentials.
2. Add verified **client reviews** in `index.html` (fake testimonials were removed to comply with India's Consumer Protection Act / CCPA Dark Patterns & Endorsement rules).
3. Replace gradient/placeholder work cards with your real screenshots/videos and descriptive `alt` text.
4. Set strict **Firestore Security Rules** in Firebase Console so only authorized users can read/write `orders` and `staff_members`.
